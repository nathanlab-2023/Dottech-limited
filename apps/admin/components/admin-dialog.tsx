'use client';

import type { ReactNode } from 'react';

export function AdminDialog({ open, title, eyebrow, description, children, onClose, maxWidth = 'max-w-lg' }: { open: boolean; title: string; eyebrow?: string; description?: string; children: ReactNode; onClose: () => void; maxWidth?: string }) {
  if (!open) return null;
  return <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4" role="dialog" aria-modal="true" aria-labelledby="admin-dialog-title">
    <div className={`w-full ${maxWidth} max-h-[92vh] overflow-y-auto rounded-t-[22px] border border-white/10 bg-[#151919] p-5 shadow-2xl sm:rounded-[22px] sm:p-6`}>
      <div className="flex items-start justify-between gap-5">
        <div className="min-w-0"><p className="text-[10px] font-semibold uppercase tracking-[.2em] text-dot-green">{eyebrow ?? 'Administration'}</p><h2 id="admin-dialog-title" className="mt-2 text-xl font-semibold text-white">{title}</h2>{description && <p className="mt-2 text-sm leading-6 text-white/45">{description}</p>}</div>
        <button type="button" onClick={onClose} className="shrink-0 rounded-lg p-2 text-lg leading-none text-white/40 hover:bg-white/5 hover:text-white" aria-label="Close dialog">×</button>
      </div>
      <div className="mt-6">{children}</div>
    </div>
  </div>;
}

export function AdminReasonDialog({ open, title, actionLabel, description, onCancel, onConfirm, busy = false }: { open: boolean; title: string; actionLabel: string; description?: string; onCancel: () => void; onConfirm: (reason: string) => void; busy?: boolean }) {
  const React = require('react') as typeof import('react');
  const [reason, setReason] = React.useState('');
  React.useEffect(() => { if (!open) setReason(''); }, [open]);
  return <AdminDialog open={open} title={title} description={description} onClose={onCancel}>
    <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[.14em] text-white/40">Reason <span className="text-dot-green">*</span></span><textarea autoFocus required rows={5} value={reason} onChange={(event) => setReason(event.target.value)} placeholder="Enter the reason for this change…" className="admin-input resize-y leading-6" /></label>
    <div className="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end"><button type="button" onClick={onCancel} className="rounded-[10px] border border-white/10 px-4 py-2.5 text-sm text-white/65 hover:text-white">Cancel</button><button type="button" disabled={busy || !reason.trim()} onClick={() => onConfirm(reason.trim())} className="rounded-[10px] bg-dot-green px-5 py-2.5 text-sm font-semibold text-[#0d1010] disabled:cursor-not-allowed disabled:opacity-40">{busy ? 'Working…' : actionLabel}</button></div>
  </AdminDialog>;
}
