"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rolePermissions = void 0;
exports.can = can;
exports.assertCan = assertCan;
exports.hashPassword = hashPassword;
exports.verifyPassword = verifyPassword;
exports.createSessionToken = createSessionToken;
exports.hashSessionToken = hashSessionToken;
const node_crypto_1 = require("node:crypto");
const node_util_1 = require("node:util");
const scrypt = (0, node_util_1.promisify)(node_crypto_1.scrypt);
const rolePermissions = {
    SUPER_ADMIN: ['*'],
    ADMINISTRATOR: ['content:read', 'content:create', 'content:update', 'content:approve', 'content:publish', 'media:*', 'leads:*', 'consultations:*', 'projects:*', 'users:read', 'analytics:*', 'notifications:*', 'audit:read', 'settings:read'],
    CONTENT_MANAGER: ['content:read', 'content:create', 'content:update', 'media:*'],
    COMMERCIAL: ['leads:*', 'consultations:*', 'content:read'],
    PROJECT_MANAGER: ['projects:*', 'content:read', 'media:read'],
    SUPPORT: ['consultations:read', 'leads:read', 'projects:read'],
    TRAINING_MANAGER: ['content:read', 'content:create', 'content:update', 'media:read'],
    ANALYST: ['analytics:read', 'content:read', 'leads:read', 'projects:read'],
};
exports.rolePermissions = rolePermissions;
function can(role, resource, action) {
    const permissions = rolePermissions[role] ?? [];
    return permissions.includes('*') || permissions.includes(`${resource}:*`) || permissions.includes(`${resource}:${action}`);
}
function assertCan(role, resource, action) {
    if (!can(role, resource, action))
        throw new Error(`Permission denied: ${role} cannot ${action} ${resource}`);
}
async function hashPassword(password) {
    if (password.length < 12)
        throw new Error('Password must be at least 12 characters.');
    const salt = (0, node_crypto_1.randomBytes)(16).toString('hex');
    const derivedKey = await scrypt(password, salt, 64);
    return `${salt}:${derivedKey.toString('hex')}`;
}
async function verifyPassword(password, storedHash) {
    const [salt, key] = storedHash.split(':');
    if (!salt || !key)
        return false;
    const derivedKey = await scrypt(password, salt, 64);
    const expected = Buffer.from(key, 'hex');
    return expected.length === derivedKey.length && (0, node_crypto_1.timingSafeEqual)(expected, derivedKey);
}
function createSessionToken() { return (0, node_crypto_1.randomBytes)(32).toString('base64url'); }
function hashSessionToken(token) { return (0, node_crypto_1.createHash)('sha256').update(token).digest('hex'); }
