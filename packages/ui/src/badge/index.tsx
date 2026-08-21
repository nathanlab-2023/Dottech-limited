import type { ReactNode } from 'react';

export function Badge({ children }: { children: ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full border border-dot-teal/30 bg-dot-teal/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-dot-green">{children}</span>;
}
