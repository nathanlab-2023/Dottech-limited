import { getDatabase } from './index';

export async function listNotifications({ search, status, page = 1, pageSize = 50 }: { search?: string; status?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = { ...(status ? { status: status as never } : {}), ...(search ? { OR: [{ event: { contains: search, mode: 'insensitive' as const } }, { recipient: { contains: search, mode: 'insensitive' as const } }, { subject: { contains: search, mode: 'insensitive' as const } }] } : {}) };
  const [items, total] = await Promise.all([database.notification.findMany({ where, include: { template: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.notification.count({ where })]);
  return { items, total, page, pageSize };
}

export async function listNotificationTemplates() {
  const database = getDatabase();
  return database.notificationTemplate.findMany({ orderBy: { name: 'asc' } });
}

export async function retryNotification(id: string, actorId: string) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const notification = await transaction.notification.findUnique({ where: { id } });
    if (!notification) throw new Error('Notification not found.');
    if (notification.status !== 'FAILED') throw new Error('Only failed notifications can be retried.');
    const updated = await transaction.notification.update({ where: { id }, data: { status: 'RETRYING', attempts: { increment: 1 }, lastError: null, nextAttemptAt: new Date() } });
    await transaction.auditLog.create({ data: { actorId, action: 'NOTIFICATION_RETRY_REQUESTED', targetType: 'Notification', targetId: id, outcome: 'SUCCESS', metadata: { attempts: updated.attempts } } });
    return updated;
  });
}
