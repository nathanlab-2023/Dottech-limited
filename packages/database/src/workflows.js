"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getLeadRecord = getLeadRecord;
exports.getContentRecord = getContentRecord;
exports.listAuditLogs = listAuditLogs;
exports.listLeadRecords = listLeadRecords;
exports.listContentRecords = listContentRecords;
exports.transitionContentRecord = transitionContentRecord;
exports.transitionLeadRecord = transitionLeadRecord;
const utils_1 = require("@dottech/utils");
const index_1 = require("./index");
async function getLeadRecord(id) {
    const database = (0, index_1.getDatabase)();
    return database.lead.findUnique({ where: { id }, include: { contact: true, organization: true, owner: true, enquiry: true, activities: { orderBy: { createdAt: 'desc' } } } });
}
async function getContentRecord(id) {
    const database = (0, index_1.getDatabase)();
    return database.content.findUnique({ where: { id }, include: { author: true, versions: { orderBy: { version: 'desc' } } } });
}
async function listAuditLogs({ search, page = 1, pageSize = 50 }) {
    const database = (0, index_1.getDatabase)();
    const where = search ? { OR: [{ action: { contains: search, mode: 'insensitive' } }, { targetType: { contains: search, mode: 'insensitive' } }, { targetId: { contains: search, mode: 'insensitive' } }] } : {};
    const [items, total] = await Promise.all([database.auditLog.findMany({ where, include: { actor: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.auditLog.count({ where })]);
    return { items, total, page, pageSize };
}
async function listLeadRecords({ search, status, page = 1, pageSize = 25 }) {
    const database = (0, index_1.getDatabase)();
    const where = { ...(status ? { status } : {}), ...(search ? { OR: [{ id: { contains: search, mode: 'insensitive' } }, { serviceInterest: { contains: search, mode: 'insensitive' } }, { organization: { name: { contains: search, mode: 'insensitive' } } }] } : {}) };
    const [items, total] = await Promise.all([database.lead.findMany({ where, include: { organization: true, owner: true, contact: true }, orderBy: { createdAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.lead.count({ where })]);
    return { items, total, page, pageSize };
}
async function listContentRecords({ search, status, page = 1, pageSize = 25 }) {
    const database = (0, index_1.getDatabase)();
    const where = { ...(status ? { status } : {}), ...(search ? { OR: [{ id: { contains: search, mode: 'insensitive' } }, { title: { contains: search, mode: 'insensitive' } }, { slug: { contains: search, mode: 'insensitive' } }] } : {}) };
    const [items, total] = await Promise.all([database.content.findMany({ where, include: { author: true }, orderBy: { updatedAt: 'desc' }, skip: (page - 1) * pageSize, take: pageSize }), database.content.count({ where })]);
    return { items, total, page, pageSize };
}
const reasonRequiredContent = new Set(['CHANGES_REQUESTED', 'UNPUBLISHED', 'ARCHIVED']);
async function transitionContentRecord({ id, to, actorId, reason }) {
    const database = (0, index_1.getDatabase)();
    return database.$transaction(async (transaction) => {
        const current = await transaction.content.findUnique({ where: { id } });
        if (!current)
            throw new Error('Content record not found.');
        if (reasonRequiredContent.has(to) && !reason?.trim())
            throw new Error(`A reason is required to move content to ${to}.`);
        const nextStatus = (0, utils_1.transitionContent)(current.status, to);
        const updated = await transaction.content.update({ where: { id }, data: { status: nextStatus, version: { increment: 1 }, publishedAt: nextStatus === 'PUBLISHED' ? new Date() : nextStatus === 'UNPUBLISHED' ? null : undefined } });
        await transaction.contentVersion.create({ data: { contentId: id, version: updated.version, body: updated.body ?? {} } });
        await transaction.auditLog.create({ data: { actorId, action: 'CONTENT_STATUS_CHANGED', targetType: 'Content', targetId: id, outcome: 'SUCCESS', reason, metadata: { from: current.status, to: nextStatus, version: updated.version } } });
        return updated;
    });
}
async function transitionLeadRecord({ id, to, actorId, reason }) {
    const database = (0, index_1.getDatabase)();
    return database.$transaction(async (transaction) => {
        const current = await transaction.lead.findUnique({ where: { id } });
        if (!current)
            throw new Error('Lead record not found.');
        const nextStatus = (0, utils_1.transitionLead)(current.status, to);
        const updated = await transaction.lead.update({ where: { id }, data: { status: nextStatus } });
        await transaction.activity.create({ data: { leadId: id, actorId, action: 'LEAD_STATUS_CHANGED', details: { from: current.status, to: nextStatus, reason } } });
        await transaction.auditLog.create({ data: { actorId, action: 'LEAD_STATUS_CHANGED', targetType: 'Lead', targetId: id, outcome: 'SUCCESS', reason, metadata: { from: current.status, to: nextStatus } } });
        return updated;
    });
}
