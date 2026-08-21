'use client';

import type { ReactNode } from 'react';

export type AdminColumn<T> = { key: string; label: string; render: (item: T) => ReactNode };

export function AdminTable<T extends { id: string }>({ columns, rows, empty = 'No records match these filters.' }: { columns: AdminColumn<T>[]; rows: T[]; empty?: string }) {
  return <div className="overflow-hidden rounded-[18px] border border-white/10 bg-white/[0.025]">
    <div className="overflow-x-auto"><table className="w-full min-w-[720px] text-left"><thead className="border-b border-white/10 bg-white/[0.025]"><tr>{columns.map((column) => <th key={column.key} className="px-5 py-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/35">{column.label}</th>)}</tr></thead><tbody className="divide-y divide-white/10">{rows.map((row) => <tr key={row.id} className="group transition hover:bg-white/[0.035]">{columns.map((column) => <td key={column.key} className="px-5 py-4 text-sm text-white/70">{column.render(row)}</td>)}</tr>)}</tbody></table>{rows.length === 0 && <div className="px-5 py-14 text-center text-sm text-white/40">{empty}</div>}</div>
  </div>;
}
