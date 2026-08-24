'use client';

import type { ReactNode } from 'react';
import { useMemo, useState } from 'react';
import { AdminLoading, AdminError } from './admin-ui';

export type AdminColumn<T> = { key: string; label: string; render: (item: T) => ReactNode };

type Props<T extends { id: string }> = {
  columns: AdminColumn<T>[];
  rows: T[];
  empty?: string;
  loading?: boolean;
  error?: string | null;
  pageSize?: number;
  onRetry?: () => void;
};

export function AdminTable<T extends { id: string }>({ columns, rows, empty = 'No records match these filters.', loading = false, error = null, pageSize = 10, onRetry }: Props<T>) {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(rows.length / pageSize));
  const safePage = Math.min(page, pageCount);
  const visibleRows = useMemo(() => rows.slice((safePage - 1) * pageSize, safePage * pageSize), [rows, safePage, pageSize]);

  if (loading) return <AdminLoading rows={Math.min(pageSize, 6)} />;
  if (error) return <AdminError message={error} onRetry={onRetry} />;

  return <div className="overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.025]">
    <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left"><thead className="border-b border-white/10 bg-white/[0.025]"><tr>{columns.map((column) => <th key={column.key} className="px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">{column.label}</th>)}</tr></thead><tbody className="divide-y divide-white/10">{visibleRows.map((row) => <tr key={row.id} className="group transition hover:bg-white/[0.035]">{columns.map((column) => <td key={column.key} className="px-5 py-4 text-sm text-white/70">{column.render(row)}</td>)}</tr>)}</tbody></table>{rows.length === 0 && <div className="px-5 py-14 text-center text-sm text-white/40">{empty}</div>}</div>
    {rows.length > 0 && <div className="flex items-center justify-between border-t border-white/10 px-5 py-3 text-xs text-white/40"><span>Showing {(safePage - 1) * pageSize + 1}–{Math.min(safePage * pageSize, rows.length)} of {rows.length}</span><div className="flex gap-2"><button type="button" disabled={safePage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="rounded-lg border border-white/10 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-30">Previous</button><span className="px-2 py-1.5">{safePage}/{pageCount}</span><button type="button" disabled={safePage === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="rounded-lg border border-white/10 px-3 py-1.5 disabled:cursor-not-allowed disabled:opacity-30">Next</button></div></div>}
  </div>;
}
