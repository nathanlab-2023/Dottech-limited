"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = void 0;
exports.authenticateCredentials = authenticateCredentials;
exports.getSessionUser = getSessionUser;
exports.revokeSession = revokeSession;
const auth_1 = require("@dottech/auth");
Object.defineProperty(exports, "hashPassword", { enumerable: true, get: function () { return auth_1.hashPassword; } });
const index_1 = require("./index");
async function authenticateCredentials(email, password) {
    const database = (0, index_1.getDatabase)();
    const user = await database.user.findUnique({ where: { email: email.trim().toLowerCase() } });
    if (!user || user.disabledAt || !(await (0, auth_1.verifyPassword)(password, user.passwordHash)))
        return null;
    const token = (0, auth_1.createSessionToken)();
    await database.session.create({ data: { tokenHash: (0, auth_1.hashSessionToken)(token), userId: user.id, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8) } });
    await database.auditLog.create({ data: { actorId: user.id, action: 'LOGIN', targetType: 'User', targetId: user.id, outcome: 'SUCCESS' } });
    return { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
}
async function getSessionUser(token) {
    const database = (0, index_1.getDatabase)();
    const session = await database.session.findUnique({ where: { tokenHash: (0, auth_1.hashSessionToken)(token) }, include: { user: true } });
    if (!session || session.revokedAt || session.expiresAt <= new Date() || session.user.disabledAt)
        return null;
    return session.user;
}
async function revokeSession(token) {
    const database = (0, index_1.getDatabase)();
    return database.session.updateMany({ where: { tokenHash: (0, auth_1.hashSessionToken)(token), revokedAt: null }, data: { revokedAt: new Date() } });
}
