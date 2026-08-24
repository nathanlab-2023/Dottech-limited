import type { ButtonHTMLAttributes } from 'react';

export function AdminButton({ className = '', variant = 'primary', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'danger' }) {
  const styles = {
    primary: 'bg-dot-green text-[#111313] hover:brightness-110',
    secondary: 'border border-white/10 bg-white/[0.04] text-white hover:bg-white/[0.08]',
    danger: 'border border-red-300/20 bg-red-300/10 text-red-100 hover:bg-red-300/15',
  }[variant];
  return <button {...props} className={`inline-flex h-11 items-center justify-center rounded-[12px] px-5 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className}`} />;
}
