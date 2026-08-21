"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listUsers = listUsers;
exports.createStaffUser = createStaffUser;
exports.disableStaffUser = disableStaffUser;
const auth_1 = require("@dottech/auth");
const index_1 = require("./index");
async function listUsers({ search, page = 1, pageSize = 50 }) {
    const database = (0, index_1.getDatabase)();
    const where = search ? { OR: [{ email: { contains: search, mode: 'insensitive' } }, { name: { contains: search, mode: 'insensitive' } }] } : {};
    const [items, total] = await Promise.all([database.user.findMany({ where, select: { id: true, email: true, name: true, role: true, disabledAt: true, createdAt: true, _count: { select: { ownedLeads: true, auditLogs: true } } }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.user.count({ where })]);
    return { items, total, page, pageSize };
}
async function createStaffUser({ email, name, password, role, actorId }) {
    const database = (0, index_1.getDatabase)();
    const passwordHash = await (0, auth_1.hashPassword)(password);
    return database.$transaction(async (transaction) => {
        const user = await transaction.user.create({ data: { email: email.trim().toLowerCase(), name: name.trim(), passwordHash, role } });
        await transaction.auditLog.create({ data: { actorId, action: 'USER_CREATED', targetType: 'User', targetId: user.id, outcome: 'SUCCESS', metadata: { role } } });
        return { id: user.id, email: user.email, name: user.name, role: user.role };
    });
}
async function disableStaffUser({ id, actorId, reason }) {
    const database = (0, index_1.getDatabase)();
    return database.$transaction(async (transaction) => {
        const user = await transaction.user.update({ where: { id }, data: { disabledAt: new Date() }, select: { id: true, email: true, name: true, role: true, disabledAt: true } });
        await transaction.session.updateMany({ where: { userId: id, revokedAt: null }, data: { revokedAt: new Date() } });
        await transaction.auditLog.create({ data: { actorId, action: 'USER_DISABLED', targetType: 'User', targetId: id, outcome: 'SUCCESS', reason } });
        return user;
    });
}
