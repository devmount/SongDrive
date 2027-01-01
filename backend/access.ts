import { CollectionAccessAction, UserContext } from 'amberbase';
import { SetlistEntity } from './models.js';
import { UserRole } from './definitions.js';

/**
 * Access rights for the setlists collection.
 * Setlists can be created by all roles, the validator below restricts readers to private ones.
 */
export const setlistsAccessRights = (user: UserContext, doc: SetlistEntity | null, action: CollectionAccessAction): boolean => {
	// Amberbase doesn't pass the new document on creation, so its content can only be checked by the validator.
	if (action === 'create') {
		return user.roles.includes(UserRole.Editor) || user.roles.includes(UserRole.Performer) || user.roles.includes(UserRole.Reader);
	}
	// Setlists can be subscribed to by all roles, but only public setlists can be read per default.
	// This is done via access tags below.
	if (action === 'subscribe') {
		return user.roles.includes(UserRole.Editor) || user.roles.includes(UserRole.Performer) || user.roles.includes(UserRole.Reader);
	}
	// Setlists can be deleted by editors or the corresponding creator.
	if (action === 'delete') {
		return user.roles.includes(UserRole.Editor) || doc?.createdBy === user.userId;
	}
	// Setlists can be updated by the corresponding creator.
	// Public setlists can be updated by editors and performers.
	if (action === 'update') {
		if (doc?.createdBy === user.userId) {
			return true;
		}
		if (doc?.isPublic && (user.roles.includes(UserRole.Editor) || user.roles.includes(UserRole.Performer))) {
			return true;
		}
		return false;
	}

	return false;
};

/**
 * The owner of a setlist can't be changed, otherwise public setlists could be taken over by other users.
 * Only editors and performers can create public setlists or make private ones public.
 */
export const setlistsValidator = (user: UserContext, oldDoc: SetlistEntity | null, newDoc: SetlistEntity | null, action: CollectionAccessAction): boolean => {
	const canPublish = user.roles.includes(UserRole.Editor) || user.roles.includes(UserRole.Performer);
	if (action === 'create') {
		return canPublish || (newDoc?.createdBy === user.userId && !newDoc?.isPublic);
	}
	if (action === 'update') {
		const isPublished = !oldDoc?.isPublic && !!newDoc?.isPublic;
		return oldDoc?.createdBy === newDoc?.createdBy && (canPublish || !isPublished);
	}
	return true;
};

/**
 * The owner of a private setlist can share it with other users
 */
export const setlistsAccessTagsFromDocument = (doc: SetlistEntity): string[] => {
	const tags = [`o-${doc.createdBy}`];
	if (doc.isPublic) {
		tags.push('public');
	} else {
		doc.sharedWith.forEach((userId) => {
			tags.push(`s-${userId}`);
		});
	}
	return tags;
};

export const setlistsAccessTagsFromUser = (user: UserContext): string[] => [
	'public',
	`o-${user.userId}`,
	`s-${user.userId}`,
];
