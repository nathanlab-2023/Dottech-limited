'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

const routes = [
  ['/dashboard', 'Dashboard'], ['/content', 'Content'], ['/services', 'Services'], ['/media', 'Media library'],
  ['/leads', 'Leads'], ['/organizations', 'Organizations'], ['/contacts', 'Contacts'], ['/enquiries', 'Enquiries'],
  ['/consultations', 'Consultations'], ['/projects', 'Projects'], ['/analytics', 'Analytics'], ['/notifications', 'Notifications'],
  ['/audit', 'Audit history'], ['/users', 'Users and roles'], ['/industries', 'Industries'], ['/settings', 'Settings'],
] as const;

export function AdminSearch({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const results = routes.filter(([, label]) => label.toLowerCase().includes(query.toLowerCase())).slice(0, 8);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;
  return <div className="fixed inset-0 z-[90] bg-black/70 p-4 pt-[12vh] backdrop-blur-sm" role="dialog" aria-modal="true">
    <button className="absolute inset-0" aria-label="Close search" onClick={onClose} />
    <div className="relative mx-auto w-full max-w-2xl overflow-hidden rounded-[20px] border border-white/10 bg-[#171a1a] shadow-2xl">
      <div className="border-b border-white/10 p-3"><input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search admin records and pages..." className="h-12 w-full rounded-[12px] bg-white/[0.04] px-4 text-sm text-white outline-none placeholder:text-white/30 focus:ring-1 focus:ring-dot-green/50" /></div>
      <div className="p-2">{results.map(([href, label]) => <button key={href} type="button" onClick={() => { router.push(href); onClose(); setQuery(''); }} className="flex w-full items-center rounded-[12px] px-4 py-3 text-left text-sm text-white/70 hover:bg-white/[0.05] hover:text-white"><span className="mr-3 text-dot-green">⌕</span>{label}<span className="ml-auto text-xs text-white/25">{href}</span></button>)}{results.length === 0 && <p className="p-6 text-center text-sm text-white/40">No admin destinations match your search.</p>}</div>
      <div className="border-t border-white/10 px-4 py-3 text-xs text-white/30">Press Esc to close</div>
    </div>
  </div>;
}
