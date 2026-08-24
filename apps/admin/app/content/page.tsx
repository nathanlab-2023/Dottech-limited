'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { QueueToolbar } from '../../components/queue-toolbar';
import { StatusBadge } from '../../components/status-badge';

type ContentRecord = { id: string; title: string; type: string; author: string; updated: string; status: string };

const statusKey = (status: string) => status.toUpperCase().replaceAll(' ', '_');
const displayStatus = (status: string) => status.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function AdminContentPage() {
  const [records, setRecords] = useState<ContentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All statuses');
  const [actionBusy, setActionBusy] = useState<string | null>(null);

  const load = () => {
    setLoading(true);
    fetch('/api/content', { cache: 'no-store' })
      .then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? 'Unable to load content.'); return payload; })
      .then((payload) => setRecords(payload.items.map((record: { id: string; title: string; type: string; author?: { name?: string }; updatedAt: string; status: string }) => ({ id: record.id, title: record.title, type: record.type, author: record.author?.name ?? 'Unknown author', updated: new Date(record.updatedAt).toLocaleDateString(), status: displayStatus(record.status) }))))
      .catch((reason) => setError(reason instanceof Error ? reason.message : 'Unable to load content.'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const filtered = useMemo(() => records.filter((record) => `${record.title} ${record.type} ${record.id}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All statuses' || record.status === filter)), [filter, records, search]);

  const transition = async (record: ContentRecord, to: string, reason?: string) => {
    setActionBusy(record.id); setError('');
    try {
      const response = await fetch('/api/workflows/content/transition', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: record.id, from: statusKey(record.status), to, ...(reason ? { reason } : {}) }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Content transition failed.');
      setRecords((current) => current.map((item) => item.id === record.id ? { ...item, status: displayStatus(to) } : item));
    } catch (reasonValue) { setError(reasonValue instanceof Error ? reasonValue.message : 'Content transition failed.'); }
    finally { setActionBusy(null); }
  };

  const handleAction = async (record: ContentRecord) => {
    if (record.status === 'In Review') return transition(record, 'APPROVED');
    if (record.status === 'Approved') return transition(record, 'PUBLISHED');
    if (record.status === 'Published') return transition(record, 'UNPUBLISHED', window.prompt('Reason for unpublishing?') ?? undefined);
    if (record.status === 'Draft') return transition(record, 'IN_REVIEW');
    if (record.status === 'Changes Requested') return transition(record, 'DRAFT');
    if (record.status === 'Unpublished') return transition(record, 'ARCHIVED', window.prompt('Reason for archiving?') ?? undefined);
    return undefined;
  };

  const secondaryAction = async (record: ContentRecord) => {
    if (record.status === 'In Review') return transition(record, 'CHANGES_REQUESTED', window.prompt('Reason for requested changes?') ?? undefined);
    if (record.status === 'Published') return transition(record, 'ARCHIVED', window.prompt('Reason for archiving?') ?? undefined);
    return undefined;
  };

  const columns: AdminColumn<ContentRecord>[] = [
    { key: 'content', label: 'Content', render: (record) => <div><Link href={`/content/${record.id}`} className="font-medium text-white transition hover:text-dot-green">{record.title}</Link><p className="mt-1 text-xs text-white/35">{record.id}</p></div> },
    { key: 'type', label: 'Type', render: (record) => <span className="text-dot-green">{record.type}</span> },
    { key: 'author', label: 'Owner', render: (record) => record.author },
    { key: 'updated', label: 'Last updated', render: (record) => record.updated },
    { key: 'status', label: 'Lifecycle', render: (record) => <StatusBadge status={record.status} /> },
    { key: 'action', label: 'Actions', render: (record) => <div className="flex flex-wrap gap-3"><Link href={`/content/${record.id}`} className="text-sm text-white/60 hover:text-white">Open</Link>{['Draft', 'In Review', 'Approved', 'Published', 'Changes Requested', 'Unpublished'].includes(record.status) && <button type="button" disabled={actionBusy === record.id} onClick={() => handleAction(record)} className="text-sm text-dot-green transition hover:text-white disabled:opacity-40">{record.status === 'Draft' ? 'Submit' : record.status === 'In Review' ? 'Approve' : record.status === 'Approved' ? 'Publish' : record.status === 'Published' ? 'Unpublish' : record.status === 'Changes Requested' ? 'Return to draft' : 'Archive'} →</button>}{['In Review', 'Published'].includes(record.status) && <button type="button" disabled={actionBusy === record.id} onClick={() => secondaryAction(record)} className="text-sm text-amber-200 transition hover:text-white disabled:opacity-40">{record.status === 'In Review' ? 'Request changes' : 'Archive'}</button>}</div> },
  ];

  return <div className="mx-auto max-w-[1480px]">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs uppercase tracking-[0.28em] text-dot-green">Content operations</p><h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">Content library</h1><p className="mt-3 max-w-2xl text-base leading-7 text-white/55">Create, review and publish the approved public story without developer intervention.</p></div><Link href="/content/new" className="w-fit rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#111313]">Create content</Link></div>
    {error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}
    <div className="mt-8 grid gap-3 sm:grid-cols-5">{[['All content', records.length], ['In review', records.filter((record) => record.status === 'In Review').length], ['Changes requested', records.filter((record) => record.status === 'Changes Requested').length], ['Published', records.filter((record) => record.status === 'Published').length], ['Drafts', records.filter((record) => record.status === 'Draft').length]].map(([label, value]) => <div key={String(label)} className="rounded-[16px] border border-white/10 bg-white/[0.03] p-4"><p className="text-xs uppercase tracking-[0.16em] text-white/40">{label}</p><p className="mt-3 text-2xl font-semibold text-white">{value}</p></div>)}</div>
    <div className="mt-8"><QueueToolbar search={search} onSearch={setSearch} filter={filter} onFilter={setFilter} filterOptions={['All statuses', 'Draft', 'In Review', 'Changes Requested', 'Approved', 'Scheduled', 'Published', 'Unpublished', 'Archived']} /><div className="mt-4">{loading ? <div className="rounded-[18px] border border-white/10 p-12 text-center text-sm text-white/40">Loading persisted content...</div> : <AdminTable columns={columns} rows={filtered} />}</div></div>
  </div>;
}
