import { createSessionToken, hashPassword, hashSessionToken, verifyPassword } from '@dottech/auth';
import { getDatabase } from './index';

export async function authenticateCredentials(email: string, password: string) {
  const database = getDatabase();
  const user = await database.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user || user.disabledAt || !(await verifyPassword(password, user.passwordHash))) return null;

  const token = createSessionToken();
  await database.session.create({ data: { tokenHash: hashSessionToken(token), userId: user.id, expiresAt: new Date(Date.now() + 1000 * 60 * 60 * 8) } });
  await database.auditLog.create({ data: { actorId: user.id, action: 'LOGIN', targetType: 'User', targetId: user.id, outcome: 'SUCCESS' } });
  return { token, user: { id: user.id, email: user.email, name: user.name, role: user.role } };
}

export async function getSessionUser(token: string) {
  const database = getDatabase();
  const session = await database.session.findUnique({ where: { tokenHash: hashSessionToken(token) }, include: { user: true } });
  if (!session || session.revokedAt || session.expiresAt <= new Date() || session.user.disabledAt) return null;
  return session.user;
}

export async function revokeSession(token: string) {
  const database = getDatabase();
  return database.session.updateMany({ where: { tokenHash: hashSessionToken(token), revokedAt: null }, data: { revokedAt: new Date() } });
}

export { hashPassword };
