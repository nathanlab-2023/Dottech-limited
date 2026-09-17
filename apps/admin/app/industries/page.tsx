'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AdminEmpty, AdminError, AdminLoading, AdminPageHeader } from '../../components/admin-ui';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { StatusBadge } from '../../components/status-badge';

type IndustryRecord = { id: string; title: string; slug: string; status: string; updatedAt: string };

export default function AdminIndustriesPage() {
  const [items, setItems] = useState<IndustryRecord[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const load = async () => {
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/content?pageSize=100', { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to load industries.');
      setItems((payload.items ?? []).filter((item: IndustryRecord & { type?: string }) => item.type === 'INDUSTRY'));
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to load industries.'); }
    finally { setLoading(false); }
  };
  useEffect(() => { void load(); }, []);
  const filtered = useMemo(() => items.filter((item) => `${item.title} ${item.slug}`.toLowerCase().includes(search.toLowerCase())), [items, search]);
  const columns: AdminColumn<IndustryRecord>[] = [
    { key: 'industry', label: 'Industry', render: (item) => <Link href={`/content/${item.id}`} className="font-medium text-white hover:text-dot-green">{item.title}<span className="mt-1 block text-xs font-normal text-white/35">/{item.slug}</span></Link> },
    { key: 'status', label: 'Lifecycle', render: (item) => <StatusBadge status={item.status.replaceAll('_', ' ')} /> },
    { key: 'updated', label: 'Updated', render: (item) => new Date(item.updatedAt).toLocaleDateString() },
    { key: 'action', label: '', render: (item) => <Link href={`/content/${item.id}/edit`} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 hover:text-white">Edit</Link> },
  ];
  return <div className="mx-auto max-w-[1480px]"><AdminPageHeader eyebrow="Website catalogue" title="Industries" description="Manage the industry catalogue as versioned editorial content. Publishing remains controlled by the editorial workflow." action={<Link href="/content/new?type=INDUSTRY" className="rounded-xl bg-dot-green px-4 py-2.5 text-sm font-semibold text-[#0d1010]">Add industry</Link>} /><div className="mt-8 flex flex-col gap-3 sm:flex-row"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search industries…" className="admin-input max-w-xl" /><Link href="/content" className="rounded-xl border border-white/10 px-4 py-2.5 text-sm text-white/55 hover:text-white">All content</Link></div><div className="mt-4">{error ? <AdminError message={error} onRetry={() => void load()} /> : loading ? <AdminLoading rows={6} /> : filtered.length === 0 ? <AdminEmpty title={search ? 'No matching industries' : 'No industries yet'} description={search ? 'Try another search term.' : 'Create the first industry catalogue record.'} /> : <AdminTable columns={columns} rows={filtered} />}</div></div>;
}
