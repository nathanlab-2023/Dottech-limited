'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

type User = { id?: string; name?: string; email?: string; role?: string };

export function AdminUserMenu() {
  const [user, setUser] = useState<User | null>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => { fetch('/api/auth/me', { cache: 'no-store' }).then((response) => response.ok ? response.json() : null).then((payload) => setUser(payload?.user ?? payload ?? null)).catch(() => undefined); }, []);
  const name = user?.name ?? 'Administrator';
  const email = user?.email ?? 'admin@dottechlimited.com';
  const role = user?.role?.replaceAll('_', ' ') ?? 'Administrator';
  return <div className="relative">
    <button type="button" onClick={() => setOpen((value) => !value)} className="flex items-center gap-3 rounded-[12px] px-2 py-1.5 text-left hover:bg-white/[0.04]" aria-expanded={open}>
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-dot-green/15 text-xs font-bold text-dot-green">{name.split(/\s+/).map((part) => part[0]).slice(0, 2).join('').toUpperCase()}</span>
      <span className="hidden sm:block"><span className="block text-xs font-semibold text-white">{name}</span><span className="block text-[11px] text-white/35">{email}</span></span>
    </button>
    {open && <div className="absolute right-0 top-12 z-50 w-64 rounded-[16px] border border-white/10 bg-[#171a1a] p-2 shadow-2xl">
      <div className="px-3 py-3"><p className="text-sm font-semibold text-white">{name}</p><p className="mt-1 text-xs text-white/40">{email}</p><p className="mt-2 text-[10px] uppercase tracking-[0.16em] text-dot-green">{role}</p></div>
      <div className="border-t border-white/10 pt-2"><Link href="/settings" onClick={() => setOpen(false)} className="block rounded-[10px] px-3 py-2 text-sm text-white/65 hover:bg-white/5 hover:text-white">Account settings</Link><form action="/api/auth/logout" method="post"><button type="submit" className="w-full rounded-[10px] px-3 py-2 text-left text-sm text-red-100/80 hover:bg-red-300/10 hover:text-red-100">Sign out</button></form></div>
    </div>}
  </div>;
}
