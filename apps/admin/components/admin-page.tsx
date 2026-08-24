'use client';

import type { ReactNode } from 'react';

export function AdminPage({
  eyebrow,
  title,
  description,
  actions,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto w-full max-w-[1480px]">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          {eyebrow && <p className="text-xs uppercase tracking-[0.28em] text-dot-green">{eyebrow}</p>}
          <h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">{title}</h1>
          {description && <p className="mt-3 max-w-3xl text-base leading-7 text-white/55">{description}</p>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-3">{actions}</div>}
      </div>
      {children}
    </main>
  );
}
