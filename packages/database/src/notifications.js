"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listNotifications = listNotifications;
exports.listNotificationTemplates = listNotificationTemplates;
exports.retryNotification = retryNotification;
const index_1 = require("./index");
async function listNotifications({ search, status, page = 1, pageSize = 50 }) {
    const database = (0, index_1.getDatabase)();
    const where = { ...(status ? { status: status } : {}), ...(search ? { OR: [{ event: { contains: search, mode: 'insensitive' } }, { recipient: { contains: search, mode: 'insensitive' } }, { subject: { contains: search, mode: 'insensitive' } }] } : {}) };
    const [items, total] = await Promise.all([database.notification.findMany({ where, include: { template: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.notification.count({ where })]);
    return { items, total, page, pageSize };
}
async function listNotificationTemplates() {
    const database = (0, index_1.getDatabase)();
    return database.notificationTemplate.findMany({ orderBy: { name: 'asc' } });
}
async function retryNotification(id, actorId) {
    const database = (0, index_1.getDatabase)();
    return database.$transaction(async (transaction) => {
        const notification = await transaction.notification.findUnique({ where: { id } });
        if (!notification)
            throw new Error('Notification not found.');
        if (notification.status !== 'FAILED')
            throw new Error('Only failed notifications can be retried.');
        const updated = await transaction.notification.update({ where: { id }, data: { status: 'RETRYING', attempts: { increment: 1 }, lastError: null, nextAttemptAt: new Date() } });
        await transaction.auditLog.create({ data: { actorId, action: 'NOTIFICATION_RETRY_REQUESTED', targetType: 'Notification', targetId: id, outcome: 'SUCCESS', metadata: { attempts: updated.attempts } } });
        return updated;
    });
}
