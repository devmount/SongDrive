import { describe, expect, it } from 'vitest';
import { setlistsAccessRights, setlistsAccessTagsFromDocument, setlistsAccessTagsFromUser, setlistsValidator } from '../access.js';
import { SetlistEntity } from '../models.js';
import { UserRole } from '../definitions.js';

const setlist = (overrides: Partial<SetlistEntity> = {}): SetlistEntity => ({
	active: false,
	createdBy: 'owner',
	date: '2026-01-01',
	entries: [],
	isPublic: false,
	position: 0,
	sharedWith: [],
	slug: 'a-setlist',
	title: 'A setlist',
	...overrides,
});

describe('setlistsAccessRights', () => {
	describe('create', () => {
		// Amberbase always passes null as document on creation
		it('allows every role', () => {
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Editor] }, null, 'create')).toBe(true);
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Performer] }, null, 'create')).toBe(true);
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Reader] }, null, 'create')).toBe(true);
		});

		it('rejects users without a role', () => {
			expect(setlistsAccessRights({ userId: 'u1', roles: [] }, null, 'create')).toBe(false);
		});
	});

	describe('subscribe', () => {
		it('allows every role', () => {
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Editor] }, null, 'subscribe')).toBe(true);
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Performer] }, null, 'subscribe')).toBe(true);
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Reader] }, null, 'subscribe')).toBe(true);
		});
	});

	describe('delete', () => {
		it('allows editors regardless of ownership', () => {
			const doc = setlist({ createdBy: 'someone-else' });
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Editor] }, doc, 'delete')).toBe(true);
		});

		it('allows the owner regardless of role', () => {
			const doc = setlist({ createdBy: 'u1' });
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Reader] }, doc, 'delete')).toBe(true);
		});

		it('rejects non-owner, non-editors', () => {
			const doc = setlist({ createdBy: 'u2' });
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Performer] }, doc, 'delete')).toBe(false);
		});
	});

	describe('update', () => {
		it('allows the owner regardless of role', () => {
			const doc = setlist({ createdBy: 'u1', isPublic: false });
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Reader] }, doc, 'update')).toBe(true);
		});

		it('allows editors/performers to update public setlists they do not own', () => {
			const doc = setlist({ createdBy: 'u2', isPublic: true });
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Editor] }, doc, 'update')).toBe(true);
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Performer] }, doc, 'update')).toBe(true);
		});

		it('rejects readers on public setlists they do not own', () => {
			const doc = setlist({ createdBy: 'u2', isPublic: true });
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Reader] }, doc, 'update')).toBe(false);
		});

		it('rejects non-owners on private setlists', () => {
			const doc = setlist({ createdBy: 'u2', isPublic: false });
			expect(setlistsAccessRights({ userId: 'u1', roles: [UserRole.Editor] }, doc, 'update')).toBe(false);
		});
	});
});

describe('setlistsValidator', () => {
	const user = { userId: 'u1', roles: [UserRole.Performer] };

	it('allows updates that keep the owner', () => {
		const doc = setlist({ createdBy: 'u2', isPublic: true });
		expect(setlistsValidator(user, doc, { ...doc, title: 'New title' }, 'update')).toBe(true);
	});

	it('rejects updates that change or remove the owner', () => {
		const doc = setlist({ createdBy: 'u2', isPublic: true });
		expect(setlistsValidator(user, doc, { ...doc, createdBy: 'u1' }, 'update')).toBe(false);
		expect(setlistsValidator(user, doc, null, 'update')).toBe(false);
	});

	it('allows editors and performers to make a private setlist public', () => {
		const doc = setlist({ createdBy: 'u1', isPublic: false });
		expect(setlistsValidator({ userId: 'u1', roles: [UserRole.Editor] }, doc, { ...doc, isPublic: true }, 'update')).toBe(true);
		expect(setlistsValidator({ userId: 'u1', roles: [UserRole.Performer] }, doc, { ...doc, isPublic: true }, 'update')).toBe(true);
	});

	it('rejects readers making their private setlist public, but allows other updates', () => {
		const reader = { userId: 'u1', roles: [UserRole.Reader] };
		const doc = setlist({ createdBy: 'u1', isPublic: false });
		expect(setlistsValidator(reader, doc, { ...doc, isPublic: true }, 'update')).toBe(false);
		expect(setlistsValidator(reader, doc, { ...doc, title: 'New title' }, 'update')).toBe(true);
	});

	it('allows editors and performers to create public setlists', () => {
		const doc = setlist({ createdBy: 'u1', isPublic: true });
		expect(setlistsValidator({ userId: 'u1', roles: [UserRole.Editor] }, null, doc, 'create')).toBe(true);
		expect(setlistsValidator({ userId: 'u1', roles: [UserRole.Performer] }, null, doc, 'create')).toBe(true);
	});

	it('allows readers to create their own private setlists only', () => {
		const reader = { userId: 'u1', roles: [UserRole.Reader] };
		expect(setlistsValidator(reader, null, setlist({ createdBy: 'u1', isPublic: false }), 'create')).toBe(true);
		expect(setlistsValidator(reader, null, setlist({ createdBy: 'u1', isPublic: true }), 'create')).toBe(false);
		expect(setlistsValidator(reader, null, setlist({ createdBy: 'u2', isPublic: false }), 'create')).toBe(false);
	});

	it('allows creating and deleting setlists', () => {
		const doc = setlist({ createdBy: 'u1' });
		expect(setlistsValidator(user, null, doc, 'create')).toBe(true);
		expect(setlistsValidator(user, doc, null, 'delete')).toBe(true);
	});
});

describe('setlistsAccessTagsFromDocument', () => {
	it('tags a public setlist with the owner and public tags', () => {
		const doc = setlist({ createdBy: 'u1', isPublic: true, sharedWith: ['u2'] });
		expect(setlistsAccessTagsFromDocument(doc)).toEqual(['o-u1', 'public']);
	});

	it('tags a private setlist with the owner and each shared user', () => {
		const doc = setlist({ createdBy: 'u1', isPublic: false, sharedWith: ['u2', 'u3'] });
		expect(setlistsAccessTagsFromDocument(doc)).toEqual(['o-u1', 's-u2', 's-u3']);
	});
});

describe('setlistsAccessTagsFromUser', () => {
	it('returns the public tag plus the user\'s own owner/shared tags', () => {
		expect(setlistsAccessTagsFromUser({ userId: 'u1', roles: [UserRole.Reader] })).toEqual(['public', 'o-u1', 's-u1']);
	});
});
