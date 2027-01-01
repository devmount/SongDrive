# ![SongDrive Logo Title](../.github/logo.png) :: Backend

This directory contains all backend functionality of SongDrive. It is built with [Amberbase](https://github.com/amberbase/amberbase).

## Get started

Make sure Node.js 24 or newer and pnpm are installed, and MariaDB is running with an empty database called "songdrive" (see [Configuration](#configuration) to use other settings).

```bash
cd backend
pnpm install
pnpm run build
pnpm run start
```

Now, the backend UI can be accessed via <http://localhost:3000/amber/ui/login>. To use SongDrive itself, build the frontend too, see the [frontend docs](../frontend/README.md).

## Configuration

The backend reads its configuration from environment variables. Without them, the defaults for local development are used.

| Variable | Default | Description |
| --- | --- | --- |
| `DB_HOST` | `localhost` | MariaDB host |
| `DB_PORT` | `3306` | MariaDB port |
| `DB_NAME` | `songdrive` | Database name (the database must exist) |
| `DB_USER` | `root` | Database user |
| `DB_PASSWORD` | `root` | Database password |
| `ADMIN_EMAIL` | `admin@songdrive.de` | Email of the admin account created on first start |
| `ADMIN_PASSWORD` | `password` | Password of the admin account created on first start |

Always set a strong `ADMIN_PASSWORD` in production. The admin account is only created if it doesn't exist yet, so changing these variables later has no effect on an existing account.

## Deployment

SongDrive runs as a single Node.js service that serves both the API and the frontend. Your server needs:

- Node.js 24 or newer and npm
- A MariaDB database
- SSH access with rsync available
- A process manager (e.g. systemd, supervisord or pm2) that runs `node dist/index.js` in the app directory, with the environment variables from above
- A web server or reverse proxy that forwards requests to port 3000

Before building, copy `frontend/.env.example` to `frontend/.env.local` and set `VITE_ADMIN_EMAIL` to the address users should contact for invitations and password resets. It is part of the built frontend and publicly visible.

The repository contains a deploy script that builds everything locally and uploads it via SSH. In the repository root, copy `deploy.env.example` to `deploy.env`, adjust the values to your server and run:

```bash
./deploy.sh
```

It builds backend and frontend, uploads `backend/dist`, `package.json` and `pnpm-lock.yaml` to the app directory, installs the production dependencies there and restarts the service.

To deploy manually instead, build backend and frontend, copy the same files to your server, run `pnpm install --prod --frozen-lockfile` there and start `node dist/index.js`.
