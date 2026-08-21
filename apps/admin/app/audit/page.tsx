'use client';

import { useEffect, useMemo, useState } from 'react';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { QueueToolbar } from '../../components/queue-toolbar';
import { StatusBadge } from '../../components/status-badge';

type Audit = { id: string; action: string; target: string; actor: string; outcome: string; reason: string; createdAt: string };

export default function AuditPage() {
  const [items, setItems] = useState<Audit[]>([]); const [search, setSearch] = useState(''); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { fetch('/api/audit').then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? 'Unable to load audit history.'); return payload; }).then((payload) => setItems(payload.items.map((item: { id: string; action: string; targetType: string; targetId?: string; actor?: { name?: string }; outcome: string; reason?: string; createdAt: string }) => ({ id: item.id, action: item.action.replaceAll('_', ' '), target: `${item.targetType} · ${item.targetId ?? 'system'}`, actor: item.actor?.name ?? 'System', outcome: item.outcome, reason: item.reason ?? '—', createdAt: new Date(item.createdAt).toLocaleString() })))).catch((reason) => setError(reason instanceof Error ? reason.message : 'Unable to load audit history.')).finally(() => setLoading(false)); }, []);
  const filtered = useMemo(() => items.filter((item) => `${item.action} ${item.target} ${item.actor} ${item.reason}`.toLowerCase().includes(search.toLowerCase())), [items, search]);
  const columns: AdminColumn<Audit>[] = [{ key: 'action', label: 'Action', render: (item) => <span className="font-medium text-white">{item.action}</span> }, { key: 'target', label: 'Target', render: (item) => item.target }, { key: 'actor', label: 'Actor', render: (item) => item.actor }, { key: 'outcome', label: 'Outcome', render: (item) => <StatusBadge status={item.outcome} /> }, { key: 'reason', label: 'Reason', render: (item) => item.reason }, { key: 'createdAt', label: 'Timestamp', render: (item) => item.createdAt }];
  return <div className="mx-auto max-w-[1480px]"><p className="text-xs uppercase tracking-[0.28em] text-dot-green">Security and governance</p><h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">Audit history</h1><p className="mt-3 max-w-2xl text-base leading-7 text-white/55">Protected, read-only history of material authentication, content, lead, project and user actions.</p>{error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}<div className="mt-8"><QueueToolbar search={search} onSearch={setSearch} filter="All actions" onFilter={() => undefined} filterOptions={['All actions']} /><div className="mt-4">{loading ? <div className="rounded-[18px] border border-white/10 p-12 text-center text-sm text-white/40">Loading protected audit history...</div> : <AdminTable columns={columns} rows={filtered} />}</div></div></div>;
}
