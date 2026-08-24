'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { AdminSearch } from './admin-search';
import { AdminTopbar } from './admin-topbar';

const groups = [
  { label: 'Workspace', items: [['/dashboard', 'Overview'], ['/content', 'Content'], ['/services', 'Services'], ['/media', 'Media library']] },
  { label: 'CRM', items: [['/leads', 'Leads'], ['/organizations', 'Organizations'], ['/contacts', 'Contacts'], ['/enquiries', 'Enquiries'], ['/consultations', 'Consultations']] },
  { label: 'Delivery', items: [['/projects', 'Projects']] },
  { label: 'Insights', items: [['/analytics', 'Analytics'], ['/notifications', 'Notifications'], ['/audit', 'Audit history']] },
  { label: 'Administration', items: [['/users', 'Users & roles'], ['/industries', 'Industries'], ['/settings', 'Settings']] },
] as const;

export function AdminShellV2({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  return <div className="min-h-screen bg-[#111313] text-white">
    <aside className={`fixed inset-y-0 left-0 z-50 w-[260px] border-r border-white/10 bg-[#111313] p-5 transition-transform lg:translate-x-0 ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="flex items-center justify-between"><Link href="/dashboard" className="flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-[12px] bg-dot-green text-sm font-black text-[#111313]">DT</span><span><span className="block font-dot-brand text-lg text-white">DOT TECH</span><span className="block text-[10px] uppercase tracking-[0.22em] text-white/30">Operations</span></span></Link><button className="lg:hidden text-white/50" onClick={() => setMobileOpen(false)} aria-label="Close navigation">×</button></div>
      <nav className="mt-8 space-y-7">{groups.map((group) => <div key={group.label}><p className="px-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/25">{group.label}</p><div className="mt-2 space-y-1">{group.items.map(([href, label]) => { const active = pathname === href || pathname.startsWith(`${href}/`); return <Link key={href} href={href} onClick={() => setMobileOpen(false)} className={`flex items-center rounded-[10px] px-3 py-2.5 text-sm transition ${active ? 'bg-dot-green/10 font-medium text-dot-green' : 'text-white/50 hover:bg-white/[0.04] hover:text-white'}`}>{label}</Link>; })}</div></div>)}</nav>
      <div className="absolute bottom-5 left-5 right-5 rounded-[14px] border border-white/10 bg-white/[0.025] p-3"><p className="text-[10px] uppercase tracking-[0.16em] text-white/25">Admin workspace</p><p className="mt-1 text-xs text-white/50">Production operations</p></div>
    </aside>
    {mobileOpen && <button className="fixed inset-0 z-40 bg-black/60 lg:hidden" aria-label="Close navigation overlay" onClick={() => setMobileOpen(false)} />}
    <div className="lg:pl-[260px]"><AdminTopbar onSearch={() => setSearchOpen(true)} /><button type="button" onClick={() => setMobileOpen(true)} className="fixed bottom-5 left-5 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-dot-green text-[#111313] shadow-lg lg:hidden" aria-label="Open navigation">☰</button><main className="admin-grid min-h-[calc(100vh-76px)] px-5 py-8 lg:px-8 lg:py-10">{children}</main></div>
    <AdminSearch open={searchOpen} onClose={() => setSearchOpen(false)} />
  </div>;
}
