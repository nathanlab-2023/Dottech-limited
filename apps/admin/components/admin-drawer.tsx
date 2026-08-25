'use client';

import { useEffect, type ReactNode } from 'react';

type Props = {
  open: boolean;
  title: string;
  eyebrow?: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
  href?: string;
};

export function AdminDrawer({ open, title, eyebrow = 'Record preview', description, children, onClose, href }: Props) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => { if (event.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKeyDown); document.body.style.overflow = previous; };
  }, [open, onClose]);

  if (!open) return null;

  return <div className="fixed inset-0 z-[90]" role="dialog" aria-modal="true" aria-labelledby="admin-drawer-title">
    <button type="button" aria-label="Close preview" onClick={onClose} className="absolute inset-0 h-full w-full cursor-default bg-black/65 backdrop-blur-[2px]" />
    <aside className="absolute right-0 top-0 flex h-full w-full max-w-2xl flex-col border-l border-white/10 bg-[#111414] shadow-2xl motion-safe:animate-[admin-drawer-in_.2s_ease-out]">
      <header className="flex shrink-0 items-start justify-between gap-5 border-b border-white/10 px-5 py-5 sm:px-6">
        <div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-dot-green">{eyebrow}</p><h2 id="admin-drawer-title" className="mt-2 break-words text-xl font-semibold text-white sm:text-2xl">{title}</h2>{description && <p className="mt-2 text-sm leading-6 text-white/45">{description}</p>}</div>
        <button type="button" onClick={onClose} className="shrink-0 rounded-lg border border-white/10 px-3 py-2 text-lg leading-none text-white/45 hover:bg-white/5 hover:text-white" aria-label="Close preview">×</button>
      </header>
      <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
      {href && <footer className="shrink-0 border-t border-white/10 bg-[#111414] px-5 py-4 sm:px-6"><a href={href} className="inline-flex min-h-10 items-center rounded-[10px] bg-dot-green px-4 py-2.5 text-sm font-semibold text-[#0d1010] hover:brightness-110">Open full record</a></footer>}
    </aside>
  </div>;
}
