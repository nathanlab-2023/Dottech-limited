import { getDatabase } from './index';

export async function listOrganizations({ search, page = 1, pageSize = 50 }: { search?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = search ? { OR: [{ name: { contains: search, mode: 'insensitive' as const } }, { industry: { contains: search, mode: 'insensitive' as const } }, { location: { contains: search, mode: 'insensitive' as const } }] } : {};
  const [items, total] = await Promise.all([database.organization.findMany({ where, include: { _count: { select: { contacts: true, enquiries: true, consultations: true, leads: true, projects: true } } }, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.organization.count({ where })]);
  return { items, total, page, pageSize };
}

export async function getOrganization(id: string) {
  const database = getDatabase();
  return database.organization.findUnique({ where: { id }, include: { contacts: true, enquiries: { orderBy: { createdAt: 'desc' }, take: 10 }, consultations: { orderBy: { createdAt: 'desc' }, take: 10 }, leads: { orderBy: { createdAt: 'desc' }, take: 10 }, projects: { orderBy: { updatedAt: 'desc' }, take: 10 } } });
}

export async function listContacts({ search, page = 1, pageSize = 50 }: { search?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = search ? { OR: [{ name: { contains: search, mode: 'insensitive' as const } }, { email: { contains: search, mode: 'insensitive' as const } }, { organization: { name: { contains: search, mode: 'insensitive' as const } } }] } : {};
  const [items, total] = await Promise.all([database.contact.findMany({ where, include: { organization: true, _count: { select: { enquiries: true, consultations: true, leads: true } } }, orderBy: { name: 'asc' }, skip: (page - 1) * pageSize, take: pageSize }), database.contact.count({ where })]);
  return { items, total, page, pageSize };
}
