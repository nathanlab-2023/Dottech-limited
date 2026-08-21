"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.listEnquiries = listEnquiries;
exports.listConsultations = listConsultations;
exports.createPublicEnquiry = createPublicEnquiry;
exports.createPublicConsultation = createPublicConsultation;
const node_crypto_1 = require("node:crypto");
const index_1 = require("./index");
async function listEnquiries({ search, page = 1, pageSize = 25 }) {
    const database = (0, index_1.getDatabase)();
    const where = search ? { OR: [{ serviceInterest: { contains: search, mode: 'insensitive' } }, { message: { contains: search, mode: 'insensitive' } }, { contact: { email: { contains: search, mode: 'insensitive' } } }, { organization: { name: { contains: search, mode: 'insensitive' } } }] } : {};
    const [items, total] = await Promise.all([database.enquiry.findMany({ where, include: { contact: true, organization: true, lead: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.enquiry.count({ where })]);
    return { items, total, page, pageSize };
}
async function listConsultations({ search, status, page = 1, pageSize = 25 }) {
    const database = (0, index_1.getDatabase)();
    const where = { ...(status ? { status: status } : {}), ...(search ? { OR: [{ reference: { contains: search, mode: 'insensitive' } }, { objective: { contains: search, mode: 'insensitive' } }, { contact: { email: { contains: search, mode: 'insensitive' } } }, { organization: { name: { contains: search, mode: 'insensitive' } } }] } : {}) };
    const [items, total] = await Promise.all([database.consultation.findMany({ where, include: { contact: true, organization: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.consultation.count({ where })]);
    return { items, total, page, pageSize };
}
async function findOrCreateContact(transaction, input) {
    const email = input.email.trim().toLowerCase();
    const existing = await transaction.contact.findFirst({ where: { email } });
    if (existing)
        return existing;
    let organizationId;
    if (input.organization?.trim()) {
        const organization = await transaction.organization.findFirst({ where: { name: input.organization.trim() } }) ?? await transaction.organization.create({ data: { name: input.organization.trim() } });
        organizationId = organization.id;
    }
    return transaction.contact.create({ data: { name: input.name.trim(), email, phone: input.phone?.trim() || undefined, organizationId } });
}
async function createPublicEnquiry(input) {
    const database = (0, index_1.getDatabase)();
    return database.$transaction(async (transaction) => {
        const contact = await findOrCreateContact(transaction, input);
        const enquiry = await transaction.enquiry.create({ data: { contactId: contact.id, organizationId: contact.organizationId, serviceInterest: input.serviceInterest.trim(), message: input.message.trim(), source: input.source?.trim() } });
        const lead = await transaction.lead.create({ data: { enquiryId: enquiry.id, contactId: contact.id, organizationId: contact.organizationId, serviceInterest: input.serviceInterest.trim(), source: input.source?.trim() } });
        await transaction.auditLog.create({ data: { action: 'PUBLIC_ENQUIRY_CREATED', targetType: 'Enquiry', targetId: enquiry.id, outcome: 'SUCCESS', metadata: { leadId: lead.id, source: input.source } } });
        return { enquiry, lead };
    });
}
async function createPublicConsultation(input) {
    const database = (0, index_1.getDatabase)();
    return database.$transaction(async (transaction) => {
        const contact = await findOrCreateContact(transaction, input);
        const consultation = await transaction.consultation.create({ data: { reference: `CON-${(0, node_crypto_1.randomUUID)().slice(0, 8).toUpperCase()}`, contactId: contact.id, organizationId: contact.organizationId, objective: input.objective.trim(), timing: input.timing?.trim() } });
        await transaction.auditLog.create({ data: { action: 'PUBLIC_CONSULTATION_CREATED', targetType: 'Consultation', targetId: consultation.id, outcome: 'SUCCESS', metadata: { reference: consultation.reference } } });
        return consultation;
    });
}
