'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AdminEmpty, AdminError, AdminLoading, AdminPageHeader } from '../../components/admin-ui';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { StatusBadge } from '../../components/status-badge';

type ServiceRecord = { id: string; title: string; slug: string; number: string; active: boolean; updatedAt: string; industries?: Array<{ industry: { title: string } }> };
export default function AdminServicesPage() {
  const [items, setItems] = useState<ServiceRecord[]>([]); const [search, setSearch] = useState(''); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  const load = async () => { setLoading(true); setError(''); try { const response = await fetch(`/api/services${search ? `?search=${encodeURIComponent(search)}` : ''}`, { cache: 'no-store' }); const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? 'Unable to load services.'); setItems(payload.items ?? []); } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to load services.'); } finally { setLoading(false); } };
  useEffect(() => { const timer = setTimeout(() => void load(), 150); return () => clearTimeout(timer); }, [search]);
  const filtered = useMemo(() => items.filter((item) => `${item.title} ${item.slug}`.toLowerCase().includes(search.toLowerCase())), [items, search]);
  const columns: AdminColumn<ServiceRecord>[] = [
    { key: 'service', label: 'Service', render: (item) => <Link href={`/services/${item.id}`} className="font-medium text-white hover:text-dot-green"><span className="mr-2 text-xs text-dot-green">{item.number}</span>{item.title}<span className="mt-1 block text-xs font-normal text-white/35">/{item.slug}</span></Link> },
    { key: 'industries', label: 'Industries', render: (item) => <span>{item.industries?.length ?? 0}</span> },
    { key: 'status', label: 'Status', render: (item) => <StatusBadge status={item.active ? 'Active' : 'Inactive'} /> },
    { key: 'updated', label: 'Updated', render: (item) => new Date(item.updatedAt).toLocaleDateString() },
    { key: 'action', label: '', render: (item) => <Link href={`/services/${item.id}`} className="rounded-lg border border-white/10 px-3 py-2 text-xs text-white/60 hover:text-white">Edit</Link> },
  ];
  return <div className="mx-auto max-w-[1480px]"><AdminPageHeader eyebrow="Website catalogue" title="Services" description="Manage the operational service catalogue and its industry relationships from the database." action={<Link href="/services/new" className="rounded-xl bg-dot-green px-4 py-2.5 text-sm font-semibold text-[#0d1010]">Add service</Link>} /><div className="mt-8"><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search services…" className="admin-input max-w-xl" /></div><div className="mt-4">{error ? <AdminError message={error} onRetry={() => void load()} /> : loading ? <AdminLoading rows={6} /> : filtered.length === 0 ? <AdminEmpty title={search ? 'No matching services' : 'No services yet'} description={search ? 'Try another search term.' : 'Create the first service catalogue record.'} /> : <AdminTable columns={columns} rows={filtered} />}</div></div>;
}
