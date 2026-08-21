import type { PermissionAction, PermissionResource, UserRole } from '@dottech/types';
declare const rolePermissions: Record<UserRole, readonly string[]>;
export declare function can(role: UserRole, resource: PermissionResource, action: PermissionAction): boolean;
export declare function assertCan(role: UserRole, resource: PermissionResource, action: PermissionAction): void;
export { rolePermissions };
export declare function hashPassword(password: string): Promise<string>;
export declare function verifyPassword(password: string, storedHash: string): Promise<boolean>;
export declare function createSessionToken(): string;
export declare function hashSessionToken(token: string): string;
