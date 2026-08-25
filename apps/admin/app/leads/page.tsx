'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { QueueToolbar } from '../../components/queue-toolbar';
import { StatusBadge } from '../../components/status-badge';

type Lead = { id: string; name: string; organization: string; interest: string; owner: string; status: string; age: string };

type FormState = { name: string; email: string; phone: string; organization: string; serviceInterest: string; source: string };
const emptyForm: FormState = { name: '', email: '', phone: '', organization: '', serviceInterest: '', source: 'admin' };

export default function AdminLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All statuses');
  const [selected, setSelected] = useState<string[]>([]);
  const [actionBusy, setActionBusy] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [saving, setSaving] = useState(false);

  const loadLeads = async () => {
    setLoading(true); setError('');
    try {
      const response = await fetch('/api/leads', { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to load leads.');
      setLeads(payload.items.map((lead: { id: string; contact?: { name?: string }; organization?: { name?: string }; serviceInterest: string; owner?: { name?: string }; status: string; createdAt: string }) => ({ id: lead.id, name: lead.contact?.name ?? 'Unknown contact', organization: lead.organization?.name ?? 'Unlinked organization', interest: lead.serviceInterest, owner: lead.owner?.name ?? 'Unassigned', status: lead.status.replaceAll('_', ' ').replace(/\b\w/g, (letter: string) => letter.toUpperCase()), age: `${Math.max(1, Math.round((Date.now() - new Date(lead.createdAt).getTime()) / 3600000))} hrs` })));
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to load leads.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { void loadLeads(); }, []);

  const filtered = useMemo(() => leads.filter((lead) => `${lead.name} ${lead.organization} ${lead.interest} ${lead.id}`.toLowerCase().includes(search.toLowerCase()) && (filter === 'All statuses' || lead.status === filter)), [filter, leads, search]);
  const toggle = (id: string) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  const assignSelected = async () => {
    setActionBusy(true); setError('');
    for (const lead of leads.filter((item) => selected.includes(item.id) && item.status === 'New')) {
      const response = await fetch('/api/workflows/lead/transition', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id: lead.id, from: 'NEW', to: 'ASSIGNED' }) });
      if (!response.ok) { const payload = await response.json(); setError(payload.error ?? `Unable to assign ${lead.id}.`); }
      else setLeads((current) => current.map((item) => item.id === lead.id ? { ...item, owner: 'Administrator', status: 'Assigned' } : item));
    }
    setSelected([]); setActionBusy(false);
  };

  const saveLead = async (event: React.FormEvent) => {
    event.preventDefault(); setSaving(true); setError('');
    try {
      const response = await fetch('/api/leads', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(form) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to create lead.');
      setShowAdd(false); setForm(emptyForm); await loadLeads();
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to create lead.'); }
    finally { setSaving(false); }
  };

  const columns: AdminColumn<Lead>[] = [
    { key: 'select', label: '', render: (lead) => <input type="checkbox" checked={selected.includes(lead.id)} onChange={() => toggle(lead.id)} aria-label={`Select ${lead.id}`} className="h-4 w-4 accent-[#05e8a3]" /> },
    { key: 'lead', label: 'Lead', render: (lead) => <div><Link href={`/leads/${lead.id}`} className="font-medium text-white transition hover:text-dot-green">{lead.name}</Link><p className="mt-1 text-xs text-white/35">{lead.id} · {lead.age}</p></div> },
    { key: 'organization', label: 'Organization', render: (lead) => lead.organization },
    { key: 'interest', label: 'Service interest', render: (lead) => lead.interest },
    { key: 'owner', label: 'Owner', render: (lead) => <span className={lead.owner === 'Unassigned' ? 'text-amber-200' : ''}>{lead.owner}</span> },
    { key: 'status', label: 'Status', render: (lead) => <StatusBadge status={lead.status} /> },
  ];

  return <div className="mx-auto max-w-[1480px]">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs uppercase tracking-[0.28em] text-dot-green">Commercial operations</p><h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">Lead pipeline</h1><p className="mt-3 max-w-2xl text-base leading-7 text-white/55">Qualify demand, assign ownership and keep every commercial conversation moving.</p></div><button type="button" onClick={() => { setError(''); setShowAdd(true); }} className="w-fit rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#111313]">Add lead</button></div>
    {error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}
    <div className="mt-8 grid gap-3 sm:grid-cols-3">{[['Total pipeline', leads.length, 'text-white'], ['Unassigned', leads.filter((lead) => lead.owner === 'Unassigned').length, 'text-amber-100'], ['Qualified', leads.filter((lead) => lead.status === 'Qualified').length, 'text-dot-green']].map(([label, value, color]) => <div key={label} className="rounded-[16px] border border-white/10 bg-white/[0.03] p-4"><p className="text-xs uppercase tracking-[0.16em] text-white/40">{label}</p><p className={`mt-3 text-2xl font-semibold ${color}`}>{value}</p></div>)}</div>
    <div className="mt-8"><QueueToolbar search={search} onSearch={setSearch} filter={filter} onFilter={setFilter} filterOptions={['All statuses', 'New', 'Assigned', 'Being Qualified', 'Needs Information', 'Qualified', 'Nurture']} selectedCount={selected.length} actionLabel={actionBusy ? 'Assigning' : 'Assign'} onAction={assignSelected} /><div className="mt-4">{loading ? <div className="rounded-[18px] border border-white/10 p-12 text-center text-sm text-white/40">Loading persisted leads...</div> : <AdminTable columns={columns} rows={filtered} />}</div></div>

    {showAdd && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4" role="dialog" aria-modal="true" aria-labelledby="add-lead-title"><form onSubmit={saveLead} className="w-full max-w-2xl rounded-[20px] border border-white/10 bg-[#111313] p-6 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Commercial intake</p><h2 id="add-lead-title" className="mt-2 font-dot-brand text-2xl text-white">Add lead</h2></div><button type="button" onClick={() => setShowAdd(false)} className="text-sm text-white/45 hover:text-white">Close</button></div><div className="mt-6 grid gap-4 sm:grid-cols-2">{([['name','Name','text'],['email','Email','email'],['phone','Phone','tel'],['organization','Organization','text'],['serviceInterest','Service interest','text'],['source','Source','text']] as const).map(([key,label,type]) => <label key={key} className="block"><span className="text-xs text-white/45">{label}{['name','email','serviceInterest'].includes(key) ? ' *' : ''}</span><input required={['name','email','serviceInterest'].includes(key)} type={type} value={form[key]} onChange={(event) => setForm((current) => ({ ...current, [key]: event.target.value }))} className="mt-2 w-full rounded-[10px] border border-white/10 bg-white/[0.04] px-3 py-2.5 text-sm text-white outline-none focus:border-dot-green/50" /></label>)}</div><div className="mt-6 flex justify-end gap-3"><button type="button" onClick={() => setShowAdd(false)} className="rounded-[10px] border border-white/10 px-4 py-2.5 text-sm text-white/60">Cancel</button><button disabled={saving} type="submit" className="rounded-[10px] bg-dot-green px-5 py-2.5 text-sm font-semibold text-[#111313] disabled:opacity-50">{saving ? 'Creating…' : 'Create lead'}</button></div></form></div>}
  </div>;
}
