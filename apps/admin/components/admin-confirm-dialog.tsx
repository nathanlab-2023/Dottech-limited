'use client';

import { AdminDialog } from './admin-dialog';

export function AdminConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  busy = false,
  onCancel,
  onConfirm,
}: {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  busy?: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}) {
  return (
    <AdminDialog open={open} title={title} description={description} onClose={onCancel}>
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          disabled={busy}
          onClick={onCancel}
          className="min-h-11 rounded-[10px] border border-white/10 px-4 py-2.5 text-sm text-white/65 hover:text-white disabled:opacity-50"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          disabled={busy}
          onClick={onConfirm}
          className={
            destructive
              ? 'min-h-11 rounded-[10px] border border-red-300/30 bg-red-400/15 px-5 py-2.5 text-sm font-semibold text-red-100 disabled:opacity-40'
              : 'min-h-11 rounded-[10px] bg-dot-green px-5 py-2.5 text-sm font-semibold text-[#0d1010] disabled:opacity-40'
          }
        >
          {busy ? 'Working…' : confirmLabel}
        </button>
      </div>
    </AdminDialog>
  );
}
