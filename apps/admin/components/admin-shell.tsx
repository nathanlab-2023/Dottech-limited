'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';

type SessionUser = { id: string; email: string; name: string; role: string };

type NavItem = {
  label: string;
  href: string;
  group: 'Workspace' | 'Operations' | 'Insights' | 'Administration';
  shortLabel?: string;
};

const navigation: NavItem[] = [
  { label: 'Overview', href: '/dashboard', group: 'Workspace' },
  { label: 'Content', href: '/content', group: 'Workspace' },
  { label: 'Leads', href: '/leads', group: 'Operations' },
  { label: 'Organizations', href: '/organizations', group: 'Operations' },
  { label: 'Contacts', href: '/contacts', group: 'Operations' },
  { label: 'Enquiries', href: '/enquiries', group: 'Operations' },
  { label: 'Consultations', href: '/consultations', group: 'Operations' },
  { label: 'Projects & milestones', href: '/projects', group: 'Operations' },
  { label: 'Analytics', href: '/analytics', group: 'Insights' },
  { label: 'Notifications', href: '/notifications', group: 'Insights' },
  { label: 'Audit history', href: '/audit', group: 'Insights' },
  { label: 'Users & roles', href: '/users', group: 'Administration' },
  { label: 'Settings', href: '/settings', group: 'Administration' },
];

const groups: NavItem['group'][] = ['Workspace', 'Operations', 'Insights', 'Administration'];

const groupDescriptions: Record<NavItem['group'], string> = {
  Workspace: 'Core workspace',
  Operations: 'Day-to-day work',
  Insights: 'Monitor and review',
  Administration: 'Access and control',
};

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [user, setUser] = useState<SessionUser | null>(null);
  const [logoutBusy, setLogoutBusy] = useState(false);

  useEffect(() => {
    if (pathname === '/login') return;
    fetch('/api/auth/me', { cache: 'no-store' })
      .then(async (response) => {
        if (!response.ok) {
          router.replace('/login');
          return;
        }
        const payload = await response.json();
        setUser(payload.user ?? null);
      })
      .catch(() => router.replace('/login'));
  }, [pathname, router]);

  const initials = useMemo(
    () => (user?.name || 'Admin').split(/\s+/).map((part) => part[0]).join('').slice(0, 2).toUpperCase(),
    [user],
  );

  const logout = async () => {
    setLogoutBusy(true);
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } finally {
      router.replace('/login');
      router.refresh();
    }
  };

  if (pathname === '/login') return <>{children}</>;

  return (
    <div className="min-h-screen bg-[#0d1010] text-white">
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-[292px] flex-col border-r border-white/10 bg-[#121615] transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
        aria-label="Admin sidebar"
      >
        <div className="flex min-h-0 flex-1 flex-col overflow-hidden px-4 py-5">
          <div className="flex items-center justify-between px-2">
            <Link href="/dashboard" className="group flex min-w-0 items-center gap-3" onClick={() => setSidebarOpen(false)}>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-[13px] border border-dot-green/20 bg-dot-green/[.07]">
                <img src="/brand/dot-tech-mark.svg" alt="Dot Tech" className="h-7 w-7" />
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[15px] font-semibold tracking-tight text-white">Dot Tech</span>
                <span className="mt-0.5 block text-[10px] uppercase tracking-[.18em] text-white/35">Admin console</span>
              </span>
            </Link>
            <button type="button" className="rounded-lg px-2 py-1 text-xs text-white/40 hover:bg-white/[.05] hover:text-white lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">Close</button>
          </div>

          <div className="mt-5 rounded-2xl border border-dot-green/15 bg-gradient-to-br from-dot-green/[.09] to-white/[.02] p-4">
            <p className="text-[9px] font-semibold uppercase tracking-[.24em] text-dot-green">Workspace</p>
            <div className="mt-2 flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-white">Dot Tech Operations</p>
                <p className="mt-1 text-xs leading-5 text-white/40">Internal administration</p>
              </div>
              <span className="mt-0.5 h-2 w-2 shrink-0 rounded-full bg-dot-green shadow-[0_0_12px_rgba(5,232,163,.7)]" aria-label="Workspace active" />
            </div>
          </div>

          <nav className="mt-6 min-h-0 flex-1 overflow-y-auto pr-1" aria-label="Admin navigation">
            <div className="space-y-5">
              {groups.map((group) => (
                <section key={group} aria-labelledby={`nav-${group}`}>
                  <div className="flex items-center justify-between px-3">
                    <p id={`nav-${group}`} className="text-[9px] font-semibold uppercase tracking-[.2em] text-white/30">{group}</p>
                    <span className="text-[9px] text-white/20">{groupDescriptions[group]}</span>
                  </div>
                  <div className="mt-2 space-y-0.5">
                    {navigation.filter((item) => item.group === group).map((item) => {
                      const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`));
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`group flex min-h-10 items-center justify-between rounded-xl px-3 text-[13px] font-medium ${active ? 'bg-dot-green text-[#0b1110] shadow-[0_8px_28px_rgba(5,232,163,.12)]' : 'text-white/58 hover:bg-white/[.045] hover:text-white'}`}
                          aria-current={active ? 'page' : undefined}
                        >
                          <span className="truncate">{item.label}</span>
                          {active ? <span className="ml-3 text-[10px] font-bold">●</span> : <span className="ml-3 text-white/10 transition group-hover:text-white/25">›</span>}
                        </Link>
                      );
                    })}
                  </div>
                </section>
              ))}
            </div>
          </nav>

          <div className="mt-4 shrink-0 rounded-2xl border border-white/10 bg-white/[.025] p-3.5">
            <div className="flex items-center gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-dot-green text-xs font-bold text-[#0d1010]">{initials}</span>
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-[.16em] text-white/30">Signed in as</p>
                <p className="mt-0.5 truncate text-xs font-semibold text-white">{user?.name ?? 'Administrator'}</p>
              </div>
            </div>
            <p className="mt-2 truncate text-[11px] text-white/35">{user?.email ?? 'Loading identity…'}</p>
            <div className="mt-3 flex items-center justify-between gap-3 border-t border-white/7 pt-3">
              <span className="truncate text-[9px] font-semibold uppercase tracking-[.15em] text-dot-green">{user?.role?.replaceAll('_', ' ') ?? 'ADMINISTRATOR'}</span>
              <div className="flex shrink-0 gap-3">
                <Link href="/settings" className="text-[11px] text-white/45 hover:text-dot-green">Settings</Link>
                <button type="button" onClick={logout} disabled={logoutBusy} className="text-[11px] text-white/35 hover:text-white disabled:opacity-50">{logoutBusy ? 'Signing out…' : 'Sign out'}</button>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {sidebarOpen && <button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-black/70 backdrop-blur-sm lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="lg:pl-[292px]">
        <header className="sticky top-0 z-20 flex min-h-[72px] items-center justify-between border-b border-white/10 bg-[#0d1010]/90 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex min-w-0 items-center gap-4">
            <button type="button" className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[.03] text-white/70 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open navigation">
              <span className="grid gap-1"><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /></span>
            </button>
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-[.22em] text-dot-green">Operations console</p>
              <p className="mt-1 truncate text-xs text-white/45">{user ? `${user.name} · ${user.role.replaceAll('_', ' ')}` : 'Loading authenticated workspace…'}</p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2.5">
            <Link href="/audit" className="hidden rounded-xl border border-white/10 bg-white/[.03] px-3.5 py-2 text-[11px] font-medium text-white/55 hover:border-dot-green/30 hover:text-white sm:block">Audit history</Link>
            <Link href="/notifications" className="grid h-10 w-10 place-items-center rounded-xl border border-dot-green/20 bg-dot-green/[.08] text-[11px] font-bold text-dot-green" aria-label="Open notifications">N</Link>
            <Link href="/settings" className="grid h-10 w-10 place-items-center rounded-xl bg-dot-green text-xs font-bold text-[#0d1010]" aria-label="Account settings">{initials}</Link>
          </div>
        </header>
        <main className="admin-grid min-h-[calc(100vh-4.5rem)] px-5 py-7 sm:px-8 sm:py-8 lg:px-10 lg:py-9">{children}</main>
      </div>
    </div>
  );
}
