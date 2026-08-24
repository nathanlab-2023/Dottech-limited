'use client';

import type { ReactNode } from 'react';

export function AdminDialog({
  open,
  title,
  description,
  children,
  onClose,
}: {
  open: boolean;
  title: string;
  description?: string;
  children: ReactNode;
  onClose: () => void;
}) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="admin-dialog-title">
      <button className="absolute inset-0 cursor-default" aria-label="Close dialog" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl rounded-[20px] border border-white/10 bg-[#171a1a] p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-5">
          <div><h2 id="admin-dialog-title" className="font-dot-brand text-2xl text-white">{title}</h2>{description && <p className="mt-2 text-sm leading-6 text-white/45">{description}</p>}</div>
          <button type="button" onClick={onClose} className="rounded-lg px-2 py-1 text-white/40 hover:bg-white/5 hover:text-white" aria-label="Close">×</button>
        </div>
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}
