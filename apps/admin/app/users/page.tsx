'use client';

import { useEffect, useMemo, useState } from 'react';
import { AdminTable, type AdminColumn } from '../../components/admin-table';
import { QueueToolbar } from '../../components/queue-toolbar';
import { StatusBadge } from '../../components/status-badge';

type User = { id: string; name: string; email: string; role: string; status: string; createdAt: string; leads: number };
const roles = ['ADMINISTRATOR', 'CONTENT_MANAGER', 'COMMERCIAL', 'PROJECT_MANAGER', 'SUPPORT', 'TRAINING_MANAGER', 'ANALYST'];

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteBusy, setInviteBusy] = useState(false);
  const [actionBusy, setActionBusy] = useState<string | null>(null);
  const [inviteForm, setInviteForm] = useState({ name: '', email: '', password: '', role: 'SUPPORT' });

  const loadUsers = async () => {
    setLoading(true); setError('');
    try {
      const response = await fetch(`/api/users?search=${encodeURIComponent(search)}`, { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to load users.');
      setUsers(payload.items.map((user: { id: string; name: string; email: string; role: string; disabledAt?: string; createdAt: string; _count?: { ownedLeads?: number } }) => ({ id: user.id, name: user.name, email: user.email, role: user.role.replaceAll('_', ' '), status: user.disabledAt ? 'Disabled' : 'Active', createdAt: new Date(user.createdAt).toLocaleDateString(), leads: user._count?.ownedLeads ?? 0 })));
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to load users.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { const timer = window.setTimeout(() => void loadUsers(), 250); return () => window.clearTimeout(timer); }, [search]);

  const disable = async (user: User) => {
    const reason = window.prompt(`Reason for disabling ${user.name}:`);
    if (!reason?.trim()) return;
    setActionBusy(user.id); setError('');
    try {
      const response = await fetch(`/api/users/${user.id}/disable`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ reason }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to disable user.');
      setUsers((current) => current.map((item) => item.id === user.id ? { ...item, status: 'Disabled' } : item));
    } catch (reasonError) { setError(reasonError instanceof Error ? reasonError.message : 'Unable to disable user.'); }
    finally { setActionBusy(null); }
  };

  const enable = async (user: User) => {
    setActionBusy(user.id); setError('');
    try {
      const response = await fetch(`/api/users/${user.id}/enable`, { method: 'POST' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to re-enable user.');
      setUsers((current) => current.map((item) => item.id === user.id ? { ...item, status: 'Active' } : item));
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to re-enable user.'); }
    finally { setActionBusy(null); }
  };

  const invite = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault(); setInviteBusy(true); setError('');
    try {
      const response = await fetch('/api/users', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(inviteForm) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to create user.');
      const user = payload.user;
      setUsers((current) => [{ id: user.id, name: user.name, email: user.email, role: user.role.replaceAll('_', ' '), status: 'Active', createdAt: new Date().toLocaleDateString(), leads: 0 }, ...current]);
      setInviteForm({ name: '', email: '', password: '', role: 'SUPPORT' }); setInviteOpen(false);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to create user.'); }
    finally { setInviteBusy(false); }
  };

  const filtered = useMemo(() => users.filter((user) => `${user.name} ${user.email} ${user.role}`.toLowerCase().includes(search.toLowerCase())), [search, users]);
  const columns: AdminColumn<User>[] = [
    { key: 'user', label: 'User', render: (user) => <div><p className="font-medium text-white">{user.name}</p><p className="mt-1 text-xs text-white/35">{user.email}</p></div> },
    { key: 'role', label: 'Role', render: (user) => <span className="text-dot-green">{user.role}</span> },
    { key: 'status', label: 'Access', render: (user) => <StatusBadge status={user.status} /> },
    { key: 'leads', label: 'Owned leads', render: (user) => user.leads },
    { key: 'createdAt', label: 'Created', render: (user) => user.createdAt },
    { key: 'action', label: 'Action', render: (user) => user.status === 'Active' ? <button type="button" disabled={actionBusy === user.id} onClick={() => disable(user)} className="text-sm text-amber-200 transition hover:text-white disabled:opacity-40">{actionBusy === user.id ? 'Working…' : 'Disable'}</button> : <button type="button" disabled={actionBusy === user.id} onClick={() => enable(user)} className="text-sm text-dot-green transition hover:text-white disabled:opacity-40">{actionBusy === user.id ? 'Working…' : 'Re-enable'}</button> },
  ];

  return <div className="mx-auto max-w-[1480px]"><p className="text-xs uppercase tracking-[0.28em] text-dot-green">Administration</p><h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">Users and roles</h1><p className="mt-3 max-w-2xl text-base leading-7 text-white/55">Control staff access, ownership and lifecycle with every material change recorded.</p>{error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}<div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><div className="flex-1"><QueueToolbar search={search} onSearch={setSearch} filter="All users" onFilter={() => undefined} filterOptions={['All users']} /></div><button type="button" onClick={() => { setError(''); setInviteOpen(true); }} className="h-11 rounded-[12px] bg-dot-green px-5 text-sm font-semibold text-[#111313]">Invite user</button></div><div className="mt-4">{loading ? <div className="rounded-[18px] border border-white/10 p-12 text-center text-sm text-white/40">Loading protected users...</div> : <AdminTable columns={columns} rows={filtered} />}</div>{inviteOpen && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"><div className="w-full max-w-lg rounded-[22px] border border-white/10 bg-[#151919] p-6 shadow-2xl"><div className="flex items-start justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Access management</p><h2 className="mt-2 text-2xl font-semibold text-white">Create staff user</h2></div><button type="button" onClick={() => setInviteOpen(false)} className="text-xl text-white/40 hover:text-white" aria-label="Close">×</button></div><form onSubmit={invite} className="mt-6 space-y-4"><label className="block"><span className="mb-2 block text-xs uppercase tracking-[0.14em] text-white/45">Full name</span><input required value={inviteForm.name} onChange={(event) => setInviteForm({ ...inviteForm, name: event.target.value })} className="h-11 w-full rounded-[10px] border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none focus:border-dot-green/50" /></label><label className="block"><span className="mb-2 block text-xs uppercase tracking-[0.14em] text-white/45">Email</span><input required type="email" value={inviteForm.email} onChange={(event) => setInviteForm({ ...inviteForm, email: event.target.value })} className="h-11 w-full rounded-[10px] border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none focus:border-dot-green/50" /></label><label className="block"><span className="mb-2 block text-xs uppercase tracking-[0.14em] text-white/45">Temporary password</span><input required minLength={12} type="password" value={inviteForm.password} onChange={(event) => setInviteForm({ ...inviteForm, password: event.target.value })} className="h-11 w-full rounded-[10px] border border-white/10 bg-white/[0.04] px-3 text-sm text-white outline-none focus:border-dot-green/50" /><span className="mt-1 block text-xs text-white/30">Minimum 12 characters.</span></label><label className="block"><span className="mb-2 block text-xs uppercase tracking-[0.14em] text-white/45">Role</span><select value={inviteForm.role} onChange={(event) => setInviteForm({ ...inviteForm, role: event.target.value })} className="h-11 w-full rounded-[10px] border border-white/10 bg-[#151919] px-3 text-sm text-white outline-none focus:border-dot-green/50">{roles.map((role) => <option key={role} value={role}>{role.replaceAll('_', ' ')}</option>)}</select></label><div className="flex justify-end gap-3 pt-2"><button type="button" onClick={() => setInviteOpen(false)} className="rounded-[10px] border border-white/10 px-4 py-2.5 text-sm text-white/65 hover:text-white">Cancel</button><button disabled={inviteBusy} type="submit" className="rounded-[10px] bg-dot-green px-5 py-2.5 text-sm font-semibold text-[#111313] disabled:opacity-50">{inviteBusy ? 'Creating…' : 'Create user'}</button></div></form></div></div>}</div>;
}
