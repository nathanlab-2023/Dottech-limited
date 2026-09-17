import type { ContentStatus, LeadStatus } from '@dottech/types';
import type { Prisma } from '@prisma/client';
import { transitionContent, transitionLead } from '@dottech/utils';
import { getDatabase } from './index';

export async function getLeadRecord(id: string) {
  const database = getDatabase();
  return database.lead.findUnique({ where: { id }, include: { contact: true, organization: true, owner: true, enquiry: true, activities: { orderBy: { createdAt: 'desc' } } } });
}

export async function getContentRecord(id: string) {
  const database = getDatabase();
  return database.content.findUnique({ where: { id }, include: { author: true, versions: { orderBy: { version: 'desc' } } } });
}

export async function listAuditLogs({ search, page = 1, pageSize = 50 }: { search?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = search ? { OR: [{ action: { contains: search, mode: 'insensitive' as const } }, { targetType: { contains: search, mode: 'insensitive' as const } }, { targetId: { contains: search, mode: 'insensitive' as const } }] } : {};
  const [items, total] = await Promise.all([database.auditLog.findMany({ where, include: { actor: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.auditLog.count({ where })]);
  return { items, total, page, pageSize };
}

export async function listLeadRecords({ search, status, page = 1, pageSize = 25 }: { search?: string; status?: LeadStatus; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = { ...(status ? { status } : {}), ...(search ? { OR: [{ id: { contains: search, mode: 'insensitive' as const } }, { serviceInterest: { contains: search, mode: 'insensitive' as const } }, { organization: { name: { contains: search, mode: 'insensitive' as const } } }] } : {}) };
  const [items, total] = await Promise.all([database.lead.findMany({ where, include: { organization: true, owner: true, contact: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.lead.count({ where })]);
  return { items, total, page, pageSize };
}

export async function createLeadRecord({ name, email, phone, organization, serviceInterest, source, ownerId, followUpAt, actorId }: { name: string; email: string; phone?: string; organization?: string; serviceInterest: string; source?: string; ownerId?: string; followUpAt?: Date; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const normalizedEmail = email.trim().toLowerCase();
    let contact = await transaction.contact.findFirst({ where: { email: normalizedEmail } });
    let organizationId: string | undefined;
    if (organization?.trim()) {
      const org = await transaction.organization.findFirst({ where: { name: organization.trim() } }) ?? await transaction.organization.create({ data: { name: organization.trim() } });
      organizationId = org.id;
    }
    if (contact) {
      contact = await transaction.contact.update({ where: { id: contact.id }, data: { name: name.trim(), phone: phone?.trim() || contact.phone, organizationId: organizationId ?? contact.organizationId } });
      organizationId = organizationId ?? contact.organizationId ?? undefined;
    } else {
      contact = await transaction.contact.create({ data: { name: name.trim(), email: normalizedEmail, phone: phone?.trim() || undefined, organizationId } });
    }
    const lead = await transaction.lead.create({ data: { contactId: contact.id, organizationId, serviceInterest: serviceInterest.trim(), source: source?.trim() || undefined, ownerId, followUpAt } });
    await transaction.activity.create({ data: { leadId: lead.id, actorId, action: 'LEAD_CREATED', details: { source: source?.trim() || null } } });
    await transaction.auditLog.create({ data: { actorId, action: 'LEAD_CREATED', targetType: 'Lead', targetId: lead.id, outcome: 'SUCCESS', metadata: { email: normalizedEmail, serviceInterest: lead.serviceInterest } } });
    return lead;
  });
}

export async function listContentRecords({ search, status, page = 1, pageSize = 25 }: { search?: string; status?: ContentStatus; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = { ...(status ? { status } : {}), ...(search ? { OR: [{ id: { contains: search, mode: 'insensitive' as const } }, { title: { contains: search, mode: 'insensitive' as const } }, { slug: { contains: search, mode: 'insensitive' as const } }] } : {}) };
  const [items, total] = await Promise.all([database.content.findMany({ where, include: { author: true }, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.content.count({ where })]);
  return { items, total, page, pageSize };
}

export async function listPublishedContent({ type, limit = 6 }: { type?: string; limit?: number }) {
  const database = getDatabase();
  return database.content.findMany({ where: { status: 'PUBLISHED', ...(type ? { type: type.trim() } : {}) }, orderBy: [{ publishedAt: 'desc' }, { updatedAt: 'desc' }], take: Math.min(20, Math.max(1, limit)) });
}

export async function listPublishedServices() {
  const database = getDatabase();
  return database.service.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' }, include: { industries: { include: { industry: true } } } });
}

export async function listPublishedIndustries() {
  const database = getDatabase();
  return database.industry.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' }, include: { services: { include: { service: true } } } });
}

export async function createContentRecord({ type, title, slug, body, authorId }: { type: string; title: string; slug: string; body?: Record<string, unknown>; authorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const jsonBody = (body ?? {}) as Prisma.InputJsonValue;
    const content = await transaction.content.create({ data: { type: type.trim(), title: title.trim(), slug: slug.trim().toLowerCase(), body: jsonBody, authorId } });
    await transaction.contentVersion.create({ data: { contentId: content.id, version: content.version, body: (content.body ?? {}) as Prisma.InputJsonValue } });
    await transaction.auditLog.create({ data: { actorId: authorId, action: 'CONTENT_CREATED', targetType: 'Content', targetId: content.id, outcome: 'SUCCESS', metadata: { title: content.title, type: content.type, version: content.version } } });
    return content;
  });
}

export async function updateContentRecord({ id, type, title, slug, body, actorId }: { id: string; type: string; title: string; slug: string; body?: Record<string, unknown>; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const current = await transaction.content.findUnique({ where: { id } });
    if (!current) throw new Error('Content record not found.');
    const nextVersion = current.version + 1;
    const jsonBody = (body ?? {}) as Prisma.InputJsonValue;
    const updated = await transaction.content.update({ where: { id }, data: { type: type.trim(), title: title.trim(), slug: slug.trim().toLowerCase(), body: jsonBody, version: nextVersion } });
    await transaction.contentVersion.create({ data: { contentId: id, version: nextVersion, body: (updated.body ?? {}) as Prisma.InputJsonValue } });
    await transaction.auditLog.create({ data: { actorId, action: 'CONTENT_UPDATED', targetType: 'Content', targetId: id, outcome: 'SUCCESS', metadata: { fromVersion: current.version, toVersion: nextVersion } } });
    return updated;
  });
}

const reasonRequiredContent = new Set<ContentStatus>(['CHANGES_REQUESTED', 'UNPUBLISHED', 'ARCHIVED']);

function testimonialConsentConfirmed(body: Prisma.JsonValue | null) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) return false;
  return (body as Prisma.JsonObject).consentConfirmed === true;
}

export async function transitionContentRecord({ id, from, to, actorId, reason }: { id: string; from?: ContentStatus; to: ContentStatus; actorId?: string; reason?: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const current = await transaction.content.findUnique({ where: { id } });
    if (!current) throw new Error('Content record not found.');
    if (from && current.status !== from) throw new Error(`Content is currently ${current.status}, not ${from}. Refresh and try again.`);
    if (reasonRequiredContent.has(to) && !reason?.trim()) throw new Error(`A reason is required to move content to ${to}.`);
    if (to === 'PUBLISHED' && current.type === 'TESTIMONIAL' && !testimonialConsentConfirmed(current.body as Prisma.JsonValue | null)) throw new Error('A testimonial cannot be published until consent is confirmed.');
    const nextStatus = transitionContent(current.status as ContentStatus, to);
    const updated = await transaction.content.update({ where: { id }, data: { status: nextStatus, version: { increment: 1 }, publishedAt: nextStatus === 'PUBLISHED' ? new Date() : nextStatus === 'UNPUBLISHED' ? null : undefined } });
    await transaction.contentVersion.create({ data: { contentId: id, version: updated.version, body: (updated.body ?? {}) as Prisma.InputJsonValue } });
    await transaction.auditLog.create({ data: { actorId, action: 'CONTENT_STATUS_CHANGED', targetType: 'Content', targetId: id, outcome: 'SUCCESS', reason, metadata: { from: current.status, to: nextStatus, version: updated.version } } });
    return updated;
  });
}

export async function restoreContentVersion({ id, version, actorId }: { id: string; version: number; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const current = await transaction.content.findUnique({ where: { id } });
    const saved = await transaction.contentVersion.findUnique({ where: { contentId_version: { contentId: id, version } } });
    if (!current) throw new Error('Content record not found.');
    if (!saved) throw new Error('Requested content version was not found.');
    const nextVersion = current.version + 1;
    const restoredBody = (saved.body ?? {}) as Prisma.InputJsonValue;
    const updated = await transaction.content.update({ where: { id }, data: { body: restoredBody, version: nextVersion } });
    await transaction.contentVersion.create({ data: { contentId: id, version: nextVersion, body: restoredBody } });
    await transaction.auditLog.create({ data: { actorId, action: 'CONTENT_VERSION_RESTORED', targetType: 'Content', targetId: id, outcome: 'SUCCESS', metadata: { restoredVersion: version, newVersion: nextVersion } } });
    return updated;
  });
}

export async function transitionLeadRecord({ id, from, to, actorId, reason }: { id: string; from?: LeadStatus; to: LeadStatus; actorId?: string; reason?: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const current = await transaction.lead.findUnique({ where: { id } });
    if (!current) throw new Error('Lead record not found.');
    if (from && current.status !== from) throw new Error(`Lead is currently ${current.status}, not ${from}. Refresh and try again.`);
    const nextStatus = transitionLead(current.status as LeadStatus, to);
    const updated = await transaction.lead.update({ where: { id }, data: { status: nextStatus } });
    await transaction.activity.create({ data: { leadId: id, actorId, action: 'LEAD_STATUS_CHANGED', details: { from: current.status, to: nextStatus, reason } } });
    await transaction.auditLog.create({ data: { actorId, action: 'LEAD_STATUS_CHANGED', targetType: 'Lead', targetId: id, outcome: 'SUCCESS', reason, metadata: { from: current.status, to: nextStatus } });
    return updated;
  });
}
