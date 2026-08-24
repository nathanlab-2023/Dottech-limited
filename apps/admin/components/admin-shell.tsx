'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';

type SessionUser = { id: string; email: string; name: string; role: string };
const navigation = [
  { label: 'Overview', href: '/dashboard', group: 'Workspace', permission: true },
  { label: 'Content', href: '/content', group: 'Workspace', permission: true },
  { label: 'Leads', href: '/leads', group: 'Operations', permission: true },
  { label: 'Organizations', href: '/organizations', group: 'Operations', permission: true },
  { label: 'Contacts', href: '/contacts', group: 'Operations', permission: true },
  { label: 'Enquiries', href: '/enquiries', group: 'Operations', permission: true },
  { label: 'Consultations', href: '/consultations', group: 'Operations', permission: true },
  { label: 'Analytics', href: '/analytics', group: 'Insights', permission: true },
  { label: 'Notifications', href: '/notifications', group: 'Insights', permission: true },
  { label: 'Audit history', href: '/audit', group: 'Insights', permission: true },
  { label: 'Users & roles', href: '/users', group: 'Administration', permission: true },
  { label: 'Settings', href: '/settings', group: 'Administration', permission: true },
];
const groups = ['Workspace', 'Operations', 'Insights', 'Administration'];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname(); const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false); const [user, setUser] = useState<SessionUser | null>(null); const [logoutBusy, setLogoutBusy] = useState(false);

  useEffect(() => { if (pathname === '/login') return; fetch('/api/auth/me', { cache: 'no-store' }).then(async (r) => { if (!r.ok) { router.replace('/login'); return; } const p = await r.json(); setUser(p.user ?? null); }).catch(() => router.replace('/login')); }, [pathname, router]);

  const initials = useMemo(() => (user?.name || 'Admin').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(), [user]);
  const logout = async () => { setLogoutBusy(true); try { await fetch('/api/auth/logout', { method: 'POST' }); } finally { router.replace('/login'); router.refresh(); } };
  if (pathname === '/login') return <>{children}</>;

  return <div className="min-h-screen bg-[#0d1010] text-white">
    <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-[#151918] px-5 py-6 transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between"><Link href="/dashboard" className="group flex items-center gap-3" onClick={() => setSidebarOpen(false)}><img src="/brand/dot-tech-logo.svg" alt="Dot Tech Admin" className="h-14 w-auto object-contain object-left transition group-hover:drop-shadow-[0_0_16px_rgba(5,232,163,.35)]" /></Link><button type="button" className="text-white/45 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">Close</button></div>
      <div className="mt-8 rounded-[18px] border border-dot-green/20 bg-dot-green/[.06] p-4"><p className="text-[10px] uppercase tracking-[.22em] text-dot-green">Workspace</p><p className="mt-2 text-sm font-medium text-white">Dot Tech Operations</p><p className="mt-1 text-xs text-white/45">Internal administration</p></div>
      <nav className="mt-8 space-y-6" aria-label="Admin navigation">{groups.map((group) => <div key={group}><p className="px-3 text-[10px] font-semibold uppercase tracking-[.22em] text-white/30">{group}</p><div className="mt-2 space-y-1">{navigation.filter((item) => item.group === group).map((item) => { const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`)); return <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} className={`flex items-center justify-between rounded-[12px] px-3 py-2.5 text-sm ${active ? 'bg-dot-green text-[#0d1010] shadow-[0_0_24px_rgba(5,232,163,.18)]' : 'text-white/60 hover:bg-white/[.05] hover:text-white'}`}><span>{item.label}</span>{active && <span aria-hidden="true" className="text-xs">●</span>}</Link>; })}</div></div>)}</nav>
      <div className="absolute inset-x-5 bottom-6 rounded-[18px] border border-white/10 bg-white/[.03] p-4"><p className="text-xs text-white/45">Signed in as</p><p className="mt-1 truncate text-sm font-medium">{user?.name ?? 'Administrator'}</p><p className="mt-1 truncate text-xs text-white/35">{user?.email ?? 'Loading identity…'}</p><p className="mt-1 text-[10px] uppercase tracking-[.14em] text-dot-green">{user?.role?.replaceAll('_', ' ') ?? 'ADMINISTRATOR'}</p><div className="mt-3 flex gap-3"><Link href="/settings" className="text-xs text-dot-green hover:text-white">Account settings</Link><button type="button" onClick={logout} disabled={logoutBusy} className="text-xs text-white/45 hover:text-white disabled:opacity-50">{logoutBusy ? 'Signing out…' : 'Sign out'}</button></div></div>
    </aside>
    {sidebarOpen && <button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}
    <div className="lg:pl-72"><header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/10 bg-[#0d1010]/85 px-5 backdrop-blur-xl sm:px-8 lg:px-10"><div className="flex items-center gap-4"><button type="button" className="grid h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/[.03] text-white/70 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><span className="grid gap-1"><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /></span></button><div><p className="text-xs uppercase tracking-[.2em] text-dot-green">Operations console</p><p className="mt-1 text-sm text-white/55">{user ? `${user.name} · ${user.role.replaceAll('_', ' ')}` : 'Loading authenticated workspace…'}</p></div></div><div className="flex items-center gap-3"><Link href="/audit" className="hidden rounded-[12px] border border-white/10 bg-white/[.03] px-4 py-2 text-xs text-white/60 hover:border-dot-green/35 hover:text-white sm:block">Audit history</Link><Link href="/notifications" className="grid h-10 w-10 place-items-center rounded-full border border-dot-green/30 bg-dot-green/10 text-xs font-bold text-dot-green" aria-label="Open notifications">N</Link><Link href="/settings" className="grid h-10 w-10 place-items-center rounded-full bg-dot-green text-sm font-bold text-[#0d1010]" aria-label="Account settings">{initials}</Link></div></header><main className="admin-grid min-h-[calc(100vh-5rem)] px-5 py-8 sm:px-8 lg:px-10">{children}</main></div>
  </div>;
}
