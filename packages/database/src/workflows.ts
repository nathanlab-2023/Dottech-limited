import type { ContentStatus, LeadStatus } from '@dottech/types';
import type { Prisma } from '@prisma/client';
import { transitionContent, transitionLead } from '@dottech/utils';
import { getDatabase } from './index';

const projectInclude = {
  organization: true,
  services: { include: { service: true } },
  industries: { include: { industry: true } },
} as const;

export async function getLeadRecord(id: string) {
  return getDatabase().lead.findUnique({ where: { id }, include: { contact: true, organization: true, owner: true, enquiry: true, activities: { orderBy: { createdAt: 'desc' } } } });
}

export async function getContentRecord(id: string) {
  return getDatabase().content.findUnique({ where: { id }, include: { author: true, project: { include: projectInclude }, versions: { orderBy: { version: 'desc' } } } });
}

export async function listAuditLogs({ search, page = 1, pageSize = 50 }: { search?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = search ? { OR: [{ action: { contains: search, mode: 'insensitive' as const } }, { targetType: { contains: search, mode: 'insensitive' as const } }, { targetId: { contains: search, mode: 'insensitive' as const } }] } : {};
  const [items, total] = await Promise.all([
    database.auditLog.findMany({ where, include: { actor: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    database.auditLog.count({ where }),
  ]);
  return { items, total, page, pageSize };
}

export async function listLeadRecords({ search, status, page = 1, pageSize = 25 }: { search?: string; status?: LeadStatus; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = { ...(status ? { status } : {}), ...(search ? { OR: [{ id: { contains: search, mode: 'insensitive' as const } }, { serviceInterest: { contains: search, mode: 'insensitive' as const } }, { organization: { name: { contains: search, mode: 'insensitive' as const } } }] } : {}) };
  const [items, total] = await Promise.all([
    database.lead.findMany({ where, include: { organization: true, owner: true, contact: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    database.lead.count({ where }),
  ]);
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
  const [items, total] = await Promise.all([
    database.content.findMany({ where, include: { author: true, project: { include: projectInclude } }, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }),
    database.content.count({ where }),
  ]);
  return { items, total, page, pageSize };
}

export async function listPublishedContent({ type, limit = 6 }: { type?: string; limit?: number }) {
  return getDatabase().content.findMany({ where: { status: 'PUBLISHED', ...(type ? { type: type.trim() } : {}) }, orderBy: [{ publishedAt: 'desc' }, { updatedAt: 'desc' }], take: Math.min(20, Math.max(1, limit)), include: { project: { include: projectInclude } } });
}

export async function listPublishedServices() {
  return getDatabase().service.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' }, include: { industries: { include: { industry: true } } } });
}

export async function listPublishedIndustries() {
  return getDatabase().industry.findMany({ where: { active: true }, orderBy: { sortOrder: 'asc' }, include: { services: { include: { service: true } } } });
}

export async function listServices({ search, active }: { search?: string; active?: boolean } = {}) {
  const database = getDatabase();
  const where = { ...(active === undefined ? {} : { active }), ...(search ? { OR: [{ slug: { contains: search, mode: 'insensitive' as const } }, { title: { contains: search, mode: 'insensitive' as const } }, { shortTitle: { contains: search, mode: 'insensitive' as const } }] } : {}) };
  return database.service.findMany({ where, orderBy: [{ sortOrder: 'asc' }, { title: 'asc' }], include: { industries: { include: { industry: true } } } });
}

export async function getService(id: string) {
  return getDatabase().service.findUnique({ where: { id }, include: { industries: { include: { industry: true } }, projects: { include: { project: true } } } });
}

export async function upsertService({ id, slug, number, title, shortTitle, summary, description, capabilities, active = true, sortOrder = 0, industryIds = [], actorId }: { id?: string; slug: string; number: string; title: string; shortTitle: string; summary: string; description: string; capabilities: unknown; active?: boolean; sortOrder?: number; industryIds?: string[]; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (tx) => {
    const data = { slug: slug.trim().toLowerCase(), number: number.trim(), title: title.trim(), shortTitle: shortTitle.trim(), summary: summary.trim(), description: description.trim(), capabilities: capabilities as Prisma.InputJsonValue, active, sortOrder };
    const service = id ? await tx.service.update({ where: { id }, data }) : await tx.service.create({ data });
    await tx.serviceIndustry.deleteMany({ where: { serviceId: service.id } });
    if (industryIds.length) await tx.serviceIndustry.createMany({ data: [...new Set(industryIds)].map((industryId) => ({ serviceId: service.id, industryId })) });
    await tx.auditLog.create({ data: { actorId, action: id ? 'SERVICE_UPDATED' : 'SERVICE_CREATED', targetType: 'Service', targetId: service.id, outcome: 'SUCCESS', metadata: { slug: service.slug } } });
    return tx.service.findUnique({ where: { id: service.id }, include: { industries: { include: { industry: true } } } });
  });
}

export async function listIndustries({ search, active }: { search?: string; active?: boolean } = {}) {
  const database = getDatabase();
  const where = { ...(active === undefined ? {} : { active }), ...(search ? { OR: [{ slug: { contains: search, mode: 'insensitive' as const } }, { title: { contains: search, mode: 'insensitive' as const } }] } : {}) };
  return database.industry.findMany({ where, orderBy: [{ sortOrder: 'asc' }, { title: 'asc' }], include: { services: { include: { service: true } } } });
}

export async function getIndustry(id: string) {
  return getDatabase().industry.findUnique({ where: { id }, include: { services: { include: { service: true } }, projects: { include: { project: true } } } });
}

export async function upsertIndustry({ id, slug, title, summary, description, focus, active = true, sortOrder = 0, serviceIds = [], actorId }: { id?: string; slug: string; title: string; summary: string; description: string; focus: unknown; active?: boolean; sortOrder?: number; serviceIds?: string[]; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (tx) => {
    const data = { slug: slug.trim().toLowerCase(), title: title.trim(), summary: summary.trim(), description: description.trim(), focus: focus as Prisma.InputJsonValue, active, sortOrder };
    const industry = id ? await tx.industry.update({ where: { id }, data }) : await tx.industry.create({ data });
    await tx.serviceIndustry.deleteMany({ where: { industryId: industry.id } });
    if (serviceIds.length) await tx.serviceIndustry.createMany({ data: [...new Set(serviceIds)].map((serviceId) => ({ serviceId, industryId: industry.id })) });
    await tx.auditLog.create({ data: { actorId, action: id ? 'INDUSTRY_UPDATED' : 'INDUSTRY_CREATED', targetType: 'Industry', targetId: industry.id, outcome: 'SUCCESS', metadata: { slug: industry.slug } } });
    return tx.industry.findUnique({ where: { id: industry.id }, include: { services: { include: { service: true } } } });
  });
}

export async function createContentRecord({ type, title, slug, body, projectId, authorId }: { type: string; title: string; slug: string; body?: Record<string, unknown>; projectId?: string; authorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const jsonBody = (body ?? {}) as Prisma.InputJsonValue;
    const content = await transaction.content.create({ data: { type: type.trim(), title: title.trim(), slug: slug.trim().toLowerCase(), body: jsonBody, authorId, projectId: projectId || null } });
    await transaction.contentVersion.create({ data: { contentId: content.id, version: content.version, body: (content.body ?? {}) as Prisma.InputJsonValue } });
    await transaction.auditLog.create({ data: { actorId: authorId, action: 'CONTENT_CREATED', targetType: 'Content', targetId: content.id, outcome: 'SUCCESS', metadata: { title: content.title, type: content.type, version: content.version, projectId: content.projectId } } });
    return content;
  });
}

export async function updateContentRecord({ id, type, title, slug, body, projectId, actorId }: { id: string; type: string; title: string; slug: string; body?: Record<string, unknown>; projectId?: string; actorId: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const current = await transaction.content.findUnique({ where: { id } });
    if (!current) throw new Error('Content record not found.');
    const nextVersion = current.version + 1;
    const jsonBody = (body ?? {}) as Prisma.InputJsonValue;
    const updated = await transaction.content.update({ where: { id }, data: { type: type.trim(), title: title.trim(), slug: slug.trim().toLowerCase(), body: jsonBody, version: nextVersion, projectId: projectId || null } });
    await transaction.contentVersion.create({ data: { contentId: id, version: nextVersion, body: (updated.body ?? {}) as Prisma.InputJsonValue } });
    await transaction.auditLog.create({ data: { actorId, action: 'CONTENT_UPDATED', targetType: 'Content', targetId: id, outcome: 'SUCCESS', metadata: { fromVersion: current.version, toVersion: nextVersion, projectId: updated.projectId } } });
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
    await transaction.auditLog.create({ data: { actorId, action: 'LEAD_STATUS_CHANGED', targetType: 'Lead', targetId: id, outcome: 'SUCCESS', reason, metadata: { from: current.status, to: nextStatus } } });
    return updated;
  });
}
