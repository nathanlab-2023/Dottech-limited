'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { AdminEmpty, AdminError, AdminLoading, AdminPageHeader } from '../../components/admin-ui';
import { QueueToolbar } from '../../components/queue-toolbar';
import { StatusBadge } from '../../components/status-badge';

type Testimonial = { id: string; title: string; slug: string; status: string; updatedAt: string; body?: { personName?: string; jobTitle?: string; organization?: string; quote?: string } };
const displayStatus = (status: string) => status.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

export default function AdminTestimonialsPage() {
  const [records, setRecords] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All statuses');

  const load = async () => {
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/content?pageSize=100&search=', { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to load testimonials.');
      setRecords((payload.items ?? []).filter((item: Testimonial) => item.slug && (item as Testimonial & { type?: string }).type === 'TESTIMONIAL'));
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to load testimonials.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { void load(); }, []);

  const filtered = useMemo(() => records.filter((record) => `${record.title} ${record.body?.personName ?? ''} ${record.body?.organization ?? ''}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All statuses' || displayStatus(record.status) === filter)), [filter, records, search]);
  const columns: AdminColumn<Testimonial>[] = [
    { key: 'client', label: 'Client', render: (record) => <div><Link href={`/content/${record.id}`} className="font-medium text-white hover:text-dot-green">{record.body?.personName ?? record.title}</Link><p className="mt-1 text-xs text-white/40">{record.body?.jobTitle ?? 'Client testimonial'}</p></div> },
    { key: 'organization', label: 'Organization', render: (record) => record.body?.organization ?? '—' },
    { key: 'quote', label: 'Quote', render: (record) => <span className="line-clamp-2 max-w-xl text-white/60">{record.body?.quote ?? 'Open to review testimonial content.'}</span> },
    { key: 'status', label: 'Status', render: (record) => <StatusBadge status={displayStatus(record.status)} /> },
    { key: 'updated', label: 'Updated', render: (record) => new Date(record.updatedAt).toLocaleDateString() },
    { key: 'action', label: 'Actions', render: (record) => <Link href={`/content/${record.id}`} className="text-sm text-dot-green hover:text-white">Open →</Link> },
  ];

  return <div className="mx-auto max-w-[1480px]">
    <AdminPageHeader eyebrow="Website content" title="Testimonials" description="Manage approved client voices and prepare them for publication across the public website." action={<Link href="/content/new?type=TESTIMONIAL" className="w-full rounded-[12px] bg-dot-green px-5 py-3 text-center text-sm font-semibold text-[#111313] sm:w-auto">Add testimonial</Link>} />
    {error && <div className="mt-6"><AdminError message={error} onRetry={() => void load()} /></div>}
    <div className="mt-8"><QueueToolbar search={search} onSearch={setSearch} filter={filter} onFilter={setFilter} filterOptions={['All statuses', 'Draft', 'In Review', 'Changes Requested', 'Approved', 'Published', 'Unpublished', 'Archived']} /><div className="mt-4">{loading ? <AdminLoading rows={6} /> : filtered.length === 0 ? <AdminEmpty title="No testimonials yet" description="Create a testimonial to add client voice to the website. New testimonials start as drafts and follow the normal editorial approval workflow." /> : <AdminTable columns={columns} rows={filtered} />}</div></div>
  </div>;
}
