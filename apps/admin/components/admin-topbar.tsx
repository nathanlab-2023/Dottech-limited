'use client';

import { useEffect } from 'react';
import { AdminSearch } from './admin-search';
import { AdminUserMenu } from './admin-user';

export function AdminTopbar({ onSearch }: { onSearch: () => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); onSearch(); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onSearch]);
  return <header className="sticky top-0 z-30 flex h-[76px] items-center justify-between gap-4 border-b border-white/10 bg-[#111313]/90 px-5 backdrop-blur-xl lg:px-8">
    <button type="button" onClick={onSearch} className="flex h-11 min-w-0 flex-1 items-center gap-3 rounded-[12px] border border-white/10 bg-white/[0.025] px-4 text-left text-sm text-white/35 hover:border-white/20 hover:text-white/55 sm:max-w-md"><span>⌕</span><span className="truncate">Search records...</span><kbd className="ml-auto hidden rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/25 sm:block">⌘K</kbd></button>
    <div className="flex items-center gap-2"><button type="button" aria-label="Notifications" className="relative flex h-10 w-10 items-center justify-center rounded-[12px] text-white/45 hover:bg-white/[0.04] hover:text-white"><span>!</span></button><AdminUserMenu /></div>
  </header>;
}
