'use client';

import type { ReactNode } from 'react';

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase().replace(/[_-]/g, ' ');
  const tone = normalized.includes('error') || normalized.includes('failed') || normalized.includes('rejected') || normalized.includes('disabled')
    ? 'border-red-400/25 bg-red-400/10 text-red-300'
    : normalized.includes('pending') || normalized.includes('review') || normalized.includes('draft')
      ? 'border-amber-300/25 bg-amber-300/10 text-amber-200'
      : normalized.includes('active') || normalized.includes('approved') || normalized.includes('published') || normalized.includes('completed') || normalized.includes('success')
        ? 'border-dot-green/25 bg-dot-green/10 text-dot-green'
        : 'border-white/10 bg-white/[.05] text-white/55';

  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.12em] ${tone}`}>{normalized}</span>;
}

export function AdminLoading({ rows = 5 }: { rows?: number }) {
  return <div className="admin-surface overflow-hidden">
    {Array.from({ length: rows }).map((_, index) => <div key={index} className="flex items-center gap-4 border-b border-white/5 px-5 py-4 last:border-0">
      <div className="h-3 w-28 animate-pulse rounded bg-white/10" />
      <div className="h-3 flex-1 animate-pulse rounded bg-white/[.06]" />
      <div className="h-3 w-20 animate-pulse rounded bg-white/[.06]" />
    </div>)}
  </div>;
}

export function AdminError({ message = 'Something went wrong while loading this section.', onRetry }: { message?: string; onRetry?: () => void }) {
  return <div role="alert" className="admin-surface border-red-400/20 bg-red-400/[.04] p-6">
    <p className="text-sm font-medium text-red-200">Unable to load this section</p>
    <p className="mt-1 text-sm text-white/45">{message}</p>
    {onRetry && <button type="button" onClick={onRetry} className="mt-4 rounded-[10px] border border-white/10 bg-white/[.04] px-3 py-2 text-xs text-white/70 hover:border-dot-green/30 hover:text-white">Retry</button>}
  </div>;
}

export function AdminEmpty({ title = 'No records found', description = 'There are no records matching the current filters.', action }: { title?: string; description?: string; action?: ReactNode }) {
  return <div className="admin-surface p-10 text-center">
    <p className="text-sm font-medium text-white/80">{title}</p>
    <p className="mx-auto mt-2 max-w-md text-sm text-white/40">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>;
}

export function AdminToolbar({ children }: { children: ReactNode }) {
  return <div className="mb-5 flex flex-col gap-3 rounded-[16px] border border-white/10 bg-white/[.025] p-3 sm:flex-row sm:items-center sm:justify-between">{children}</div>;
}
