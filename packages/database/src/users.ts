import { hashPassword } from '@dottech/auth';
import type { UserRole } from '@dottech/types';
import { getDatabase } from './index';

export async function listUsers({ search, page = 1, pageSize = 50 }: { search?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = search ? { OR: [{ email: { contains: search, mode: 'insensitive' as const } }, { name: { contains: search, mode: 'insensitive' as const } }] } : {};
  const [items, total] = await Promise.all([database.user.findMany({ where, select: { id: true, email: true, name: true, role: true, disabledAt: true, createdAt: true, _count: { select: { ownedLeads: true, auditLogs: true } } }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.user.count({ where })]);
  return { items, total, page, pageSize };
}

export async function createStaffUser({ email, name, password, role, actorId }: { email: string; name: string; password: string; role: UserRole; actorId: string }) {
  const database = getDatabase();
  const passwordHash = await hashPassword(password);
  return database.$transaction(async (transaction) => {
    const user = await transaction.user.create({ data: { email: email.trim().toLowerCase(), name: name.trim(), passwordHash, role } });
    await transaction.auditLog.create({ data: { actorId, action: 'USER_CREATED', targetType: 'User', targetId: user.id, outcome: 'SUCCESS', metadata: { role } } });
    return { id: user.id, email: user.email, name: user.name, role: user.role };
  });
}

export async function disableStaffUser({ id, actorId, reason }: { id: string; actorId: string; reason: string }) {
  const database = getDatabase();
  if (id === actorId) throw new Error('You cannot disable your own administrator account.');
  return database.$transaction(async (transaction) => {
    const user = await transaction.user.update({ where: { id }, data: { disabledAt: new Date() }, select: { id: true, email: true, name: true, role: true, disabledAt: true } });
    await transaction.session.updateMany({ where: { userId: id, revokedAt: null }, data: { revokedAt: new Date() } });
    await transaction.auditLog.create({ data: { actorId, action: 'USER_DISABLED', targetType: 'User', targetId: id, outcome: 'SUCCESS', reason } });
    return user;
  });
}

export async function enableStaffUser({ id, actorId }: { id: string; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const user = await transaction.user.update({ where: { id }, data: { disabledAt: null }, select: { id: true, email: true, name: true, role: true, disabledAt: true } });
    await transaction.auditLog.create({ data: { actorId, action: 'USER_ENABLED', targetType: 'User', targetId: id, outcome: 'SUCCESS' } });
    return user;
  });
}
