'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { AdminReasonDialog } from '../../../components/admin-dialog';
import { StatusBadge } from '../../../components/status-badge';

const nextStatuses: Record<string, string[]> = { NEW: ['ASSIGNED'], ASSIGNED: ['BEING_QUALIFIED'], BEING_QUALIFIED: ['QUALIFIED', 'NURTURE', 'NEEDS_INFORMATION', 'DUPLICATE', 'UNQUALIFIED'] };
const needsReason = new Set(['NURTURE', 'NEEDS_INFORMATION', 'DUPLICATE', 'UNQUALIFIED']);

export default function LeadDetailPage({ params }: { params: { id: string } }) {
  const [record, setRecord] = useState<any>(null); const [error, setError] = useState(''); const [busy, setBusy] = useState(false); const [reasonTarget, setReasonTarget] = useState<string | null>(null);
  useEffect(() => { fetch(`/api/leads/${params.id}`, { cache: 'no-store' }).then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? 'Unable to load lead.'); return payload.record; }).then(setRecord).catch((reason) => setError(reason instanceof Error ? reason.message : 'Unable to load lead.')); }, [params.id]);

  const transition = async (to: string, reason?: string) => { if (!record) return; setBusy(true); setError(''); try { const response = await fetch('/api/workflows/lead/transition', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: record.id, from: record.status, to, ...(reason ? { reason } : {}) }) }); const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? 'Lead transition failed.'); setRecord(payload.record ?? { ...record, status: to }); setReasonTarget(null); } catch (reasonValue) { setError(reasonValue instanceof Error ? reasonValue.message : 'Lead transition failed.'); } finally { setBusy(false); } };
  const chooseStatus = (status: string) => needsReason.has(status) ? setReasonTarget(status) : void transition(status);

  if (error && !record) return <div className="mx-auto max-w-5xl"><Link href="/leads" className="text-sm text-dot-green">← Back to leads</Link><div className="mt-8 rounded-[16px] border border-amber-300/20 bg-amber-300/10 p-5 text-amber-100">{error}</div></div>;
  if (!record) return <div className="mx-auto max-w-5xl text-sm text-white/40">Loading lead record...</div>;
  const options = nextStatuses[record.status] ?? [];
  const reasonLabel = reasonTarget ? reasonTarget.replaceAll('_', ' ').toLowerCase() : 'status change';

  return <div className="mx-auto max-w-6xl"><Link href="/leads" className="text-sm text-dot-green">← Back to leads</Link><div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end"><div><p className="text-xs uppercase tracking-[0.24em] text-dot-green">Lead record</p><h1 className="mt-3 font-dot-brand text-4xl text-white">{record.contact?.name ?? 'Unknown contact'}</h1><p className="mt-2 text-white/50">{record.id} · {record.organization?.name ?? 'Unlinked organization'}</p></div><StatusBadge status={record.status.replaceAll('_', ' ')} /></div>
    {error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}
    <div className="mt-6 flex flex-wrap gap-2">{options.map((status) => <button key={status} type="button" disabled={busy} onClick={() => chooseStatus(status)} className="rounded-[10px] border border-dot-green/30 bg-dot-green/[0.06] px-4 py-2 text-sm text-dot-green hover:bg-dot-green/10 disabled:opacity-40">{status.replaceAll('_', ' ')} →</button>)}</div>
    <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"><section className="rounded-[18px] border border-white/10 bg-white/[0.03] p-6"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Commercial context</p><dl className="mt-6 grid gap-5 sm:grid-cols-2"><div><dt className="text-xs text-white/35">Service interest</dt><dd className="mt-1 text-white">{record.serviceInterest}</dd></div><div><dt className="text-xs text-white/35">Owner</dt><dd className="mt-1 text-white">{record.owner?.name ?? 'Unassigned'}</dd></div><div><dt className="text-xs text-white/35">Contact email</dt><dd className="mt-1 text-white">{record.contact?.email ?? 'Not supplied'}</dd></div><div><dt className="text-xs text-white/35">Follow-up</dt><dd className="mt-1 text-white">{record.followUpAt ? new Date(record.followUpAt).toLocaleDateString() : 'Not scheduled'}</dd></div></dl>{record.enquiry?.message && <div className="mt-8 border-t border-white/10 pt-6"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Original requirement</p><p className="mt-3 leading-7 text-white/65">{record.enquiry.message}</p></div>}</section><section className="rounded-[18px] border border-white/10 bg-white/[0.03] p-6"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Activity history</p><div className="mt-5 space-y-4">{record.activities?.length ? record.activities.map((activity: any) => <div key={activity.id} className="border-l border-dot-green/40 pl-4"><p className="text-sm text-white">{activity.action.replaceAll('_', ' ')}</p><p className="mt-1 text-xs text-white/35">{new Date(activity.createdAt).toLocaleString()}</p></div>) : <p className="text-sm text-white/40">No activity has been recorded yet.</p>}</div></section></div>
    <AdminReasonDialog open={Boolean(reasonTarget)} title={`Move to ${reasonLabel}?`} actionLabel="Confirm transition" description="A reason is required for this commercial workflow decision and will be recorded with the transition." onCancel={() => setReasonTarget(null)} onConfirm={(reason) => transition(reasonTarget!, reason)} busy={busy} />
  </div>;
}
