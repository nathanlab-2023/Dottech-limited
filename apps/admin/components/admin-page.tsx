import type { ReactNode } from 'react';

export function AdminPage({ title, description, actions }: { title: string; description?: string; actions?: ReactNode }) {
  return <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">{title}</h1>
      {description && <p className="mt-2 max-w-2xl text-sm leading-6 text-white/45">{description}</p>}
    </div>
    {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
  </div>;
}

export function AdminButton({ children, variant = 'primary', type = 'button', onClick, disabled }: { children: ReactNode; variant?: 'primary' | 'secondary' | 'danger'; type?: 'button' | 'submit' | 'reset'; onClick?: () => void; disabled?: boolean }) {
  const styles = variant === 'primary'
    ? 'bg-dot-green text-[#0d1010] hover:brightness-110'
    : variant === 'danger'
      ? 'border border-red-400/25 bg-red-400/10 text-red-200 hover:bg-red-400/15'
      : 'border border-white/10 bg-white/[.04] text-white/70 hover:border-dot-green/30 hover:text-white';
  return <button type={type} onClick={onClick} disabled={disabled} className={`rounded-[10px] px-4 py-2.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-40 ${styles}`}>{children}</button>;
}
