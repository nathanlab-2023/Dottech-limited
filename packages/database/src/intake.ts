import { randomUUID } from 'node:crypto';
import { getDatabase } from './index';

export async function listEnquiries({ search, page = 1, pageSize = 25 }: { search?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = search ? { OR: [{ serviceInterest: { contains: search, mode: 'insensitive' as const } }, { message: { contains: search, mode: 'insensitive' as const } }, { contact: { email: { contains: search, mode: 'insensitive' as const } } }, { organization: { name: { contains: search, mode: 'insensitive' as const } } }] } : {};
  const [items, total] = await Promise.all([database.enquiry.findMany({ where, include: { contact: true, organization: true, lead: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.enquiry.count({ where })]);
  return { items, total, page, pageSize };
}

export async function listConsultations({ search, status, page = 1, pageSize = 25 }: { search?: string; status?: string; page?: number; pageSize?: number }) {
  const database = getDatabase();
  const where = { ...(status ? { status: status as never } : {}), ...(search ? { OR: [{ reference: { contains: search, mode: 'insensitive' as const } }, { objective: { contains: search, mode: 'insensitive' as const } }, { contact: { email: { contains: search, mode: 'insensitive' as const } } }, { organization: { name: { contains: search, mode: 'insensitive' as const } } }] } : {}) };
  const [items, total] = await Promise.all([database.consultation.findMany({ where, include: { contact: true, organization: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.consultation.count({ where })]);
  return { items, total, page, pageSize };
}

async function findOrCreateContact(transaction: any, input: { name: string; email: string; phone?: string; organization?: string }) {
  const email = input.email.trim().toLowerCase();
  const existing = await transaction.contact.findFirst({ where: { email } });
  if (existing) return existing;
  let organizationId: string | undefined;
  if (input.organization?.trim()) {
    const organization = await transaction.organization.findFirst({ where: { name: input.organization.trim() } }) ?? await transaction.organization.create({ data: { name: input.organization.trim() } });
    organizationId = organization.id;
  }
  return transaction.contact.create({ data: { name: input.name.trim(), email, phone: input.phone?.trim() || undefined, organizationId } });
}

export async function createPublicEnquiry(input: { name: string; email: string; phone?: string; organization?: string; serviceInterest: string; message: string; source?: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const contact = await findOrCreateContact(transaction, input);
    const enquiry = await transaction.enquiry.create({ data: { contactId: contact.id, organizationId: contact.organizationId, serviceInterest: input.serviceInterest.trim(), message: input.message.trim(), source: input.source?.trim() } });
    const lead = await transaction.lead.create({ data: { enquiryId: enquiry.id, contactId: contact.id, organizationId: contact.organizationId, serviceInterest: input.serviceInterest.trim(), source: input.source?.trim() } });
    await transaction.auditLog.create({ data: { action: 'PUBLIC_ENQUIRY_CREATED', targetType: 'Enquiry', targetId: enquiry.id, outcome: 'SUCCESS', metadata: { leadId: lead.id, source: input.source } } });
    return { enquiry, lead };
  });
}

export async function createPublicConsultation(input: { name: string; email: string; phone?: string; organization?: string; objective: string; timing?: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const contact = await findOrCreateContact(transaction, input);
    const consultation = await transaction.consultation.create({ data: { reference: `CON-${randomUUID().slice(0, 8).toUpperCase()}`, contactId: contact.id, organizationId: contact.organizationId, objective: input.objective.trim(), timing: input.timing?.trim() } });
    await transaction.auditLog.create({ data: { action: 'PUBLIC_CONSULTATION_CREATED', targetType: 'Consultation', targetId: consultation.id, outcome: 'SUCCESS', metadata: { reference: consultation.reference } } });
    return consultation;
  });
}
