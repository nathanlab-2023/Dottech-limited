'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { useState } from 'react';

const navigation = [
  { label: 'Overview', href: '/dashboard', group: 'Workspace' },
  { label: 'Content', href: '/content', group: 'Workspace' },
  { label: 'Services', href: '/services', group: 'Workspace' },
  { label: 'Media library', href: '/media', group: 'Workspace' },
  { label: 'Leads', href: '/leads', group: 'Operations' },
  { label: 'Organizations', href: '/organizations', group: 'Operations' },
  { label: 'Contacts', href: '/contacts', group: 'Operations' },
  { label: 'Enquiries', href: '/enquiries', group: 'Operations' },
  { label: 'Consultations', href: '/consultations', group: 'Operations' },
  { label: 'Projects', href: '/projects', group: 'Operations' },
  { label: 'Analytics', href: '/analytics', group: 'Insights' },
  { label: 'Notifications', href: '/notifications', group: 'Insights' },
  { label: 'Audit history', href: '/audit', group: 'Insights' },
  { label: 'Users & roles', href: '/users', group: 'Administration' },
  { label: 'Settings', href: '/settings', group: 'Administration' },
];

const groups = ['Workspace', 'Operations', 'Insights', 'Administration'];

export function AdminShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  if (pathname === '/login') return <>{children}</>;

  return (
    <div className="min-h-screen bg-[#111313] text-white">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-white/10 bg-[#171919] px-5 py-6 transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="flex items-center justify-between">
          <Link href="/dashboard" className="group flex items-center gap-3" onClick={() => setSidebarOpen(false)}>
            <img src="/brand/dot-tech-logo.svg" alt="Dot Tech Admin" className="h-14 w-auto object-contain object-left transition group-hover:drop-shadow-[0_0_16px_rgba(5,232,163,0.35)]" />
          </Link>
          <button type="button" className="text-white/45 lg:hidden" onClick={() => setSidebarOpen(false)} aria-label="Close navigation">Close</button>
        </div>

        <div className="mt-8 rounded-[18px] border border-dot-green/20 bg-dot-green/[0.06] p-4">
          <p className="text-[10px] uppercase tracking-[0.22em] text-dot-green">Workspace</p>
          <p className="mt-2 text-sm font-medium text-white">Dot Tech Operations</p>
          <p className="mt-1 text-xs text-white/45">Internal administration</p>
        </div>

        <nav className="mt-8 space-y-6" aria-label="Admin navigation">
          {groups.map((group) => (
            <div key={group}>
              <p className="px-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/30">{group}</p>
              <div className="mt-2 space-y-1">
                {navigation.filter((item) => item.group === group).map((item) => {
                  const active = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(`${item.href}/`));
                  return <Link key={item.href} href={item.href} onClick={() => setSidebarOpen(false)} className={`flex items-center justify-between rounded-[12px] px-3 py-2.5 text-sm transition ${active ? 'bg-dot-green text-[#111313] shadow-[0_0_24px_rgba(5,232,163,0.18)]' : 'text-white/60 hover:bg-white/[0.05] hover:text-white'}`}><span>{item.label}</span>{active && <span className="text-xs">●</span>}</Link>;
                })}
              </div>
            </div>
          ))}
        </nav>

        <div className="absolute inset-x-5 bottom-6 rounded-[18px] border border-white/10 bg-white/[0.03] p-4">
          <p className="text-xs text-white/45">Signed in as</p>
          <p className="mt-1 text-sm font-medium">Administrator</p>
          <button type="button" className="mt-3 text-xs text-dot-green transition hover:text-white">Account settings</button>
        </div>
      </aside>

      {sidebarOpen && <button type="button" aria-label="Close navigation overlay" className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      <div className="lg:pl-72">
        <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-white/10 bg-[#111313]/85 px-5 backdrop-blur-xl sm:px-8 lg:px-10">
          <div className="flex items-center gap-4">
            <button type="button" className="grid h-10 w-10 place-items-center rounded-[12px] border border-white/10 bg-white/[0.03] text-white/70 lg:hidden" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><span className="grid gap-1"><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /><span className="h-px w-4 bg-current" /></span></button>
            <div><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Operations console</p><p className="mt-1 text-sm text-white/55">Keep the connected system moving.</p></div>
          </div>
          <div className="flex items-center gap-3"><button type="button" className="hidden rounded-[12px] border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-white/60 transition hover:border-dot-green/35 hover:text-white sm:block">Search records</button><button type="button" className="grid h-10 w-10 place-items-center rounded-full border border-dot-green/30 bg-dot-green/10 text-dot-green" aria-label="Notifications">!</button><div className="grid h-10 w-10 place-items-center rounded-full bg-dot-green text-sm font-bold text-[#111313]">AD</div></div>
        </header>
        <main className="admin-grid min-h-[calc(100vh-5rem)] px-5 py-8 sm:px-8 lg:px-10">{children}</main>
      </div>
    </div>
  );
}
