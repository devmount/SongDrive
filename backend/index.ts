import { amber } from 'amberbase';
import cookieParser from 'cookie-parser';
import express from 'express';
import rateLimit from 'express-rate-limit';
import { readFileSync } from 'fs';
import * as path from 'path';
import { fileURLToPath } from 'url';
import { setlistsAccessRights, setlistsAccessTagsFromDocument, setlistsAccessTagsFromUser, setlistsValidator } from './access.js';
import { SetlistEntity, SongEntity } from './models.js';
import { UserRole } from './definitions.js';

// Amberbase doesn't catch errors in its async request handlers, so log them instead of letting them crash the server
process.on('unhandledRejection', (error) => console.error('Unhandled rejection:', error));

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const appInit = amber()
	// Database config from env vars, falling back to local development defaults
	.withConfig({
		db_host: process.env.DB_HOST ?? 'localhost',
		db_password: process.env.DB_PASSWORD ?? 'root',
		db_username: process.env.DB_USER ?? 'root',
		db_name: process.env.DB_NAME ?? 'songdrive',
		db_port: Number(process.env.DB_PORT ?? 3306),
	})
	.withPath('/amber')
	.withCollection<SongEntity>('songs', {
		accessRights: {
			[UserRole.Editor]: ['create', 'subscribe', 'update', 'delete'],
			[UserRole.Performer]: ['subscribe'],
			[UserRole.Reader]: ['subscribe']
		}
	})
	.withCollection<SetlistEntity>('setlists', {
		accessRights: setlistsAccessRights,
		accessTagsFromDocument: setlistsAccessTagsFromDocument,
		accessTagsFromUser: setlistsAccessTagsFromUser,
		validator: setlistsValidator,
	})
	.withUi({
		availableRoles: [UserRole.Editor, UserRole.Performer, UserRole.Reader],
		theme: 'dark',
		loginTargetUrl: '/#/tenant={tenant}',
		title: 'SongDrive Manager',
	});

const expressApp = express();
// Use the client IP forwarded by the reverse proxy, so rate limits apply per client
expressApp.set('trust proxy', 1);
// Send reset links created in the Amberbase manager to SongDrive's own localized reset page
expressApp.get('/amber/ui/resetpassword', (req, res) => {
	res.redirect(`/reset-password?token=${encodeURIComponent(String(req.query.token ?? ''))}`);
});
const amberApp = await appInit.create(expressApp);

expressApp.use(cookieParser())
expressApp.use(express.static(path.join(__dirname, 'static')));

// Read the version from package.json, which is always located next to the dist directory
const { version } = JSON.parse(readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
expressApp.get('/version', (_req, res) => {
	res.send(`Version: ${version}`);
});

// Limit requests per client, shared by the routes below
const limiter = rateLimit({
	windowMs: 60 * 1000,
	limit: 100,
	standardHeaders: true,
	legacyHeaders: false,
});

// Return the email a password reset link belongs to, so the reset page can show it
expressApp.get('/reset-password/email', limiter, async (req, res) => {
	// Malformed tokens throw, treat them like invalid ones
	const user = await amberApp.auth.validatePasswordResetToken(String(req.query.token ?? '')).catch(() => null);
	if (!user) {
		res.status(404).end();
		return;
	}
	res.json({ email: user.email });
});

// Fallback to the SPA entry point for client-side routes (e.g. /profile) on hard reload.
// Splat was chosen as conventional default name.
expressApp.get('/*splat', limiter, (_req, res) => {
	res.sendFile(path.join(__dirname, 'static', 'index.html'));
});

amberApp.addAdminIfNotExists(
	process.env.ADMIN_EMAIL ?? 'admin@songdrive.de',
	'Admin',
	process.env.ADMIN_PASSWORD ?? 'password',
	[UserRole.Editor]
);
amberApp.addOrUpdateTenant('default', 'Default Tenant', {});

// Log uncaught WebSocket errors in Amberbase too, but only once running, so that a failed start still ends the process
amberApp.listen(3000, '0.0.0.0').once('listening', () => {
	process.on('uncaughtException', (error) => console.error('Uncaught exception:', error));
});
