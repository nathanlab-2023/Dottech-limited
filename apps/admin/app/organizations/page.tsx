'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { QueueToolbar } from '../../components/queue-toolbar';

type Organization = { id: string; name: string; industry: string; location: string; contacts: number; enquiries: number; leads: number; projects: number };

export default function OrganizationsPage() {
  const [items, setItems] = useState<Organization[]>([]); const [search, setSearch] = useState(''); const [loading, setLoading] = useState(true); const [error, setError] = useState('');
  useEffect(() => { fetch('/api/organizations').then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? 'Unable to load organizations.'); return payload; }).then((payload) => setItems(payload.items.map((item: { id: string; name: string; industry?: string; location?: string; _count: { contacts: number; enquiries: number; leads: number; projects: number } }) => ({ id: item.id, name: item.name, industry: item.industry ?? 'Not specified', location: item.location ?? 'Not specified', contacts: item._count.contacts, enquiries: item._count.enquiries, leads: item._count.leads, projects: item._count.projects })))).catch((reason) => setError(reason instanceof Error ? reason.message : 'Unable to load organizations.')).finally(() => setLoading(false)); }, []);
  const filtered = useMemo(() => items.filter((item) => `${item.name} ${item.industry} ${item.location}`.toLowerCase().includes(search.toLowerCase())), [items, search]);
  const columns: AdminColumn<Organization>[] = [{ key: 'name', label: 'Organization', render: (item) => <div><Link href={`/organizations/${item.id}`} className="font-medium text-white hover:text-dot-green">{item.name}</Link><p className="mt-1 text-xs text-white/35">{item.location}</p></div> }, { key: 'industry', label: 'Industry', render: (item) => item.industry }, { key: 'contacts', label: 'Contacts', render: (item) => item.contacts }, { key: 'enquiries', label: 'Enquiries', render: (item) => item.enquiries }, { key: 'leads', label: 'Leads', render: (item) => item.leads }, { key: 'projects', label: 'Projects', render: (item) => item.projects }];
  return <div className="mx-auto max-w-[1480px]"><p className="text-xs uppercase tracking-[0.28em] text-dot-green">CRM directory</p><h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">Organizations</h1><p className="mt-3 max-w-2xl text-base leading-7 text-white/55">The account context behind contacts, enquiries, consultations, leads and projects.</p>{error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}<div className="mt-8"><QueueToolbar search={search} onSearch={setSearch} filter="All organizations" onFilter={() => undefined} filterOptions={['All organizations']} /><div className="mt-4">{loading ? <div className="rounded-[18px] border border-white/10 p-12 text-center text-sm text-white/40">Loading organizations...</div> : <AdminTable columns={columns} rows={filtered} />}</div></div></div>;
}
