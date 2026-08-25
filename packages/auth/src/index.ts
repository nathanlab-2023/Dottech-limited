import type { PermissionAction, PermissionResource, UserRole } from '@dottech/types';
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';

const scrypt = promisify(scryptCallback);

const rolePermissions: Record<UserRole, readonly string[]> = {
	SUPER_ADMIN: ['*'],
	ADMINISTRATOR: ['content:read', 'content:create', 'content:update', 'content:approve', 'content:publish', 'media:*', 'leads:*', 'consultations:*', 'projects:*', 'users:read', 'analytics:*', 'notifications:*', 'audit:read', 'settings:read', 'settings:update'],
	CONTENT_MANAGER: ['content:read', 'content:create', 'content:update', 'media:*'],
	COMMERCIAL: ['leads:*', 'consultations:*', 'content:read'],
	PROJECT_MANAGER: ['projects:*', 'content:read', 'media:read'],
	SUPPORT: ['consultations:read', 'leads:read', 'projects:read'],
	TRAINING_MANAGER: ['content:read', 'content:create', 'content:update', 'media:read'],
	ANALYST: ['analytics:read', 'content:read', 'leads:read', 'projects:read'],
};

export function can(role: UserRole, resource: PermissionResource, action: PermissionAction) {
	const permissions = rolePermissions[role] ?? [];
	return permissions.includes('*') || permissions.includes(`${resource}:*`) || permissions.includes(`${resource}:${action}`);
}

export function assertCan(role: UserRole, resource: PermissionResource, action: PermissionAction) {
	if (!can(role, resource, action)) throw new Error(`Permission denied: ${role} cannot ${action} ${resource}`);
}

export { rolePermissions };

export async function hashPassword(password: string) {
	if (password.length < 12) throw new Error('Password must be at least 12 characters.');
	const salt = randomBytes(16).toString('hex');
	const derivedKey = await scrypt(password, salt, 64) as Buffer;
	return `${salt}:${derivedKey.toString('hex')}`;
}

export async function verifyPassword(password: string, storedHash: string) {
	const [salt, key] = storedHash.split(':');
	if (!salt || !key) return false;
	const derivedKey = await scrypt(password, salt, 64) as Buffer;
	const expected = Buffer.from(key, 'hex');
	return expected.length === derivedKey.length && timingSafeEqual(expected, derivedKey);
}

export function createSessionToken() { return randomBytes(32).toString('base64url'); }
export function hashSessionToken(token: string) { return createHash('sha256').update(token).digest('hex'); }
