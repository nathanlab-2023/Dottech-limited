import { getDatabase } from './index';
import type { ContentStatus, LeadStatus } from '@prisma/client';

// ... existing workflow helpers ...

export async function transitionContentRecord({ id, from, to, actorId, reason }: { id: string; from?: ContentStatus; to: ContentStatus; actorId?: string; reason?: string }) {
  const database = getDatabase();
  return database.$transaction(async (transaction) => {
    const current = await transaction.content.findUnique({ where: { id } });
    if (!current) throw new Error('Content record not found.');
    if (from && current.status !== from) throw new Error(`Content is currently ${current.status}, not ${from}. Refresh and try again.`);
    const nextStatus = transitionContent(current.status as ContentStatus, to);
    const updated = await transaction.content.update({ where: { id }, data: { status: nextStatus, version: { increment: 1 } } });
    await transaction.contentVersion.create({ data: { contentId: id, version: updated.version, body: updated.body ?? {} } });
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
    const updated = await transaction.content.update({ where: { id }, data: { body: saved.body, version: nextVersion } });
    await transaction.contentVersion.create({ data: { contentId: id, version: nextVersion, body: saved.body } });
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
