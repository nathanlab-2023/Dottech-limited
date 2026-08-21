"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listOrganizations = listOrganizations;
exports.getOrganization = getOrganization;
exports.listContacts = listContacts;
const index_1 = require("./index");
async function listOrganizations({ search, page = 1, pageSize = 50 }) {
    const database = (0, index_1.getDatabase)();
    const where = search ? { OR: [{ name: { contains: search, mode: 'insensitive' } }, { industry: { contains: search, mode: 'insensitive' } }, { location: { contains: search, mode: 'insensitive' } }] } : {};
    const [items, total] = await Promise.all([database.organization.findMany({ where, include: { _count: { select: { contacts: true, enquiries: true, consultations: true, leads: true, projects: true } } }, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.organization.count({ where })]);
    return { items, total, page, pageSize };
}
async function getOrganization(id) {
    const database = (0, index_1.getDatabase)();
    return database.organization.findUnique({ where: { id }, include: { contacts: true, enquiries: { orderBy: { createdAt: 'desc' }, take: 10 }, consultations: { orderBy: { createdAt: 'desc' }, take: 10 }, leads: { orderBy: { createdAt: 'desc' }, take: 10 }, projects: { orderBy: { updatedAt: 'desc' }, take: 10 } } });
}
async function listContacts({ search, page = 1, pageSize = 50 }) {
    const database = (0, index_1.getDatabase)();
    const where = search ? { OR: [{ name: { contains: search, mode: 'insensitive' } }, { email: { contains: search, mode: 'insensitive' } }, { organization: { name: { contains: search, mode: 'insensitive' } } }] } : {};
    const [items, total] = await Promise.all([database.contact.findMany({ where, include: { organization: true, _count: { select: { enquiries: true, consultations: true, leads: true } } }, orderBy: { name: 'asc' }, skip: (page - 1) * pageSize, take: pageSize }), database.contact.count({ where })]);
    return { items, total, page, pageSize };
}
