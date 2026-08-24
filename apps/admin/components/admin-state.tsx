import type { ReactNode } from 'react';

export function AdminLoading({ label = 'Loading...' }: { label?: string }) {
  return <div className="rounded-[18px] border border-white/10 bg-white/[0.025] p-12 text-center text-sm text-white/40">{label}</div>;
}

export function AdminError({ children }: { children: ReactNode }) {
  return <div role="alert" className="rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{children}</div>;
}

export function AdminEmpty({ title = 'Nothing here yet.', description }: { title?: string; description?: string }) {
  return <div className="rounded-[18px] border border-dashed border-white/10 bg-white/[0.02] px-6 py-14 text-center"><p className="text-sm font-medium text-white/70">{title}</p>{description && <p className="mx-auto mt-2 max-w-lg text-sm leading-6 text-white/40">{description}</p>}</div>;
}
