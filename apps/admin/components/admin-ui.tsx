'use client';

import type { ReactNode } from 'react';

export function StatusBadge({ status }: { status: string }) {
  const normalized = status.toLowerCase().replace(/[_-]/g, ' ');
  const tone = normalized.includes('error') || normalized.includes('failed') || normalized.includes('rejected') || normalized.includes('disabled') || normalized.includes('blocked')
    ? 'border-red-400/25 bg-red-400/10 text-red-300'
    : normalized.includes('pending') || normalized.includes('review') || normalized.includes('draft') || normalized.includes('awaiting') || normalized.includes('new') || normalized.includes('progress')
      ? 'border-amber-300/25 bg-amber-300/10 text-amber-200'
      : normalized.includes('active') || normalized.includes('approved') || normalized.includes('published') || normalized.includes('completed') || normalized.includes('complete') || normalized.includes('success') || normalized.includes('qualified') || normalized.includes('assigned')
        ? 'border-dot-green/25 bg-dot-green/10 text-dot-green'
        : 'border-white/10 bg-white/[.05] text-white/55';

  return <span className={`inline-flex max-w-full items-center rounded-full border px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[.1em] ${tone}`}>
    <span className="truncate">{normalized}</span>
  </span>;
}

export function AdminLoading({ rows = 5 }: { rows?: number }) {
  return <div className="admin-surface overflow-hidden" aria-busy="true" aria-label="Loading">
    {Array.from({ length: rows }).map((_, index) => <div key={index} className="flex items-center gap-4 border-b border-white/5 px-4 py-4 last:border-0 sm:px-5">
      <div className="h-3 w-24 animate-pulse rounded bg-white/10 sm:w-28" />
      <div className="h-3 flex-1 animate-pulse rounded bg-white/[.06]" />
      <div className="hidden h-3 w-20 animate-pulse rounded bg-white/[.06] sm:block" />
    </div>)}
  </div>;
}

export function AdminError({ message = 'Something went wrong while loading this section.', onRetry }: { message?: string; onRetry?: () => void }) {
  return <div role="alert" className="admin-surface border-red-400/20 bg-red-400/[.04] p-5 sm:p-6">
    <p className="text-sm font-medium text-red-200">Unable to load this section</p>
    <p className="mt-1 text-sm leading-6 text-white/45">{message}</p>
    {onRetry && <button type="button" onClick={onRetry} className="mt-4 min-h-10 rounded-[10px] border border-white/10 bg-white/[.04] px-3.5 py-2 text-xs font-medium text-white/70 hover:border-dot-green/30 hover:text-white">Retry</button>}
  </div>;
}

export function AdminEmpty({ title = 'No records found', description = 'There are no records matching the current filters.', action }: { title?: string; description?: string; action?: ReactNode }) {
  return <div className="admin-surface p-8 text-center sm:p-10">
    <p className="text-sm font-medium text-white/80">{title}</p>
    <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-white/40">{description}</p>
    {action && <div className="mt-5">{action}</div>}
  </div>;
}

export function AdminToolbar({ children }: { children: ReactNode }) {
  return <div className="admin-toolbar mb-5 flex flex-col gap-3 rounded-[16px] border border-white/10 bg-white/[.025] p-3 sm:p-4 lg:flex-row lg:items-center lg:justify-between">{children}</div>;
}

export function AdminPageHeader({ eyebrow, title, description, actions, action }: { eyebrow: string; title: string; description?: string; actions?: ReactNode; action?: ReactNode }) {
  const headerActions = actions ?? action;
  return <header className="admin-page-header flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
    <div className="min-w-0">
      <p className="text-[10px] font-semibold uppercase tracking-[.24em] text-dot-green sm:text-xs">{eyebrow}</p>
      <h1 className="mt-2.5 break-words font-dot-brand text-3xl leading-tight text-white sm:mt-3 sm:text-4xl lg:text-5xl">{title}</h1>
      {description && <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50 sm:text-base sm:leading-7">{description}</p>}
    </div>
    {headerActions && <div className="flex w-full flex-wrap gap-2 md:w-auto md:justify-end">{headerActions}</div>}
  </header>;
}
