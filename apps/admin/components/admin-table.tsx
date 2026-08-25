'use client';

import type { ReactNode } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { AdminLoading, AdminError, AdminEmpty } from './admin-ui';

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

  useEffect(() => { if (page > pageCount) setPage(pageCount); }, [page, pageCount]);
  useEffect(() => { setPage(1); }, [rows.length, pageSize]);

  if (loading) return <AdminLoading rows={Math.min(pageSize, 6)} />;
  if (error) return <AdminError message={error} onRetry={onRetry} />;
  if (rows.length === 0) return <AdminEmpty description={empty} />;

  const primaryColumns = columns.filter((column) => column.label !== '').slice(0, 3);
  const secondaryColumns = columns.filter((column) => column.label !== '').slice(3);
  const start = (safePage - 1) * pageSize + 1;
  const end = Math.min(safePage * pageSize, rows.length);

  return <div className="admin-table-shell overflow-hidden rounded-[18px] border border-white/10 bg-white/[.025]">
    <div className="hidden overflow-x-auto md:block">
      <table className="w-full min-w-[760px] text-left">
        <thead className="border-b border-white/10 bg-white/[.025]"><tr>{columns.map((column) => <th scope="col" key={column.key} className="whitespace-nowrap px-4 py-3.5 text-[10px] font-semibold uppercase tracking-[.16em] text-white/35 sm:px-5">{column.label}</th>)}</tr></thead>
        <tbody className="divide-y divide-white/10">{visibleRows.map((row) => <tr key={row.id} className="group transition hover:bg-white/[.035]">{columns.map((column) => <td key={column.key} className="px-4 py-3.5 align-top text-sm text-white/70 sm:px-5 sm:py-4">{column.render(row)}</td>)}</tr>)}</tbody>
      </table>
    </div>

    <div className="divide-y divide-white/10 md:hidden">
      {visibleRows.map((row) => <article key={row.id} className="p-4 sm:p-5">
        <div className="space-y-3">
          {primaryColumns.map((column, index) => <div key={column.key} className={index === 0 ? 'text-[15px]' : 'text-sm'}>
            {index === 0 ? <div className="min-w-0 text-white">{column.render(row)}</div> : <div><p className="text-[9px] font-semibold uppercase tracking-[.14em] text-white/30">{column.label}</p><div className="mt-1 min-w-0 break-words text-white/65">{column.render(row)}</div></div>}
          </div>)}
          {secondaryColumns.length > 0 && <div className="grid gap-3 border-t border-white/7 pt-3 sm:grid-cols-2">{secondaryColumns.map((column) => <div key={column.key} className="min-w-0"><p className="text-[9px] font-semibold uppercase tracking-[.14em] text-white/30">{column.label}</p><div className="mt-1 break-words text-sm text-white/60">{column.render(row)}</div></div>)}</div>}
        </div>
      </article>)}
    </div>

    <div className="flex flex-col gap-3 border-t border-white/10 px-4 py-3 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-5">
      <span>Showing {start}–{end} of {rows.length}</span>
      <div className="flex w-full items-center justify-between gap-2 sm:w-auto"><button type="button" disabled={safePage === 1} onClick={() => setPage((value) => Math.max(1, value - 1))} className="min-h-10 rounded-lg border border-white/10 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-30">Previous</button><span className="min-w-12 text-center">{safePage}/{pageCount}</span><button type="button" disabled={safePage === pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))} className="min-h-10 rounded-lg border border-white/10 px-3 py-2 disabled:cursor-not-allowed disabled:opacity-30">Next</button></div>
    </div>
  </div>;
}
