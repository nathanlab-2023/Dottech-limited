'use client';

import { useEffect, useState } from 'react';

export function AdminToast({ message, tone = 'success' }: { message: string; tone?: 'success' | 'error' | 'info' }) {
  const [visible, setVisible] = useState(true);
  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 4200);
    return () => window.clearTimeout(timer);
  }, []);
  if (!visible) return null;
  const toneClass = tone === 'error'
    ? 'border-red-300/20 bg-red-300/10 text-red-100'
    : tone === 'info'
      ? 'border-white/15 bg-white/[.06] text-white/80'
      : 'border-dot-green/20 bg-dot-green/10 text-dot-green';
  return (
    <div className={`fixed bottom-4 right-4 z-[120] max-w-[min(92vw,420px)] rounded-[14px] border px-4 py-3 text-sm shadow-2xl backdrop-blur ${toneClass}`} role="status">
      <div className="flex items-start gap-3">
        <span className="flex-1 leading-6">{message}</span>
        <button type="button" onClick={() => setVisible(false)} className="min-h-7 min-w-7 rounded-md text-white/45 hover:bg-white/10 hover:text-white" aria-label="Dismiss notification">×</button>
      </div>
    </div>
  );
}

export function useAdminNotice() {
  const [notice, setNotice] = useState<{ message: string; tone: 'success' | 'error' | 'info' } | null>(null);
  const notify = (message: string, tone: 'success' | 'error' | 'info' = 'success') => setNotice({ message, tone });
  const clear = () => setNotice(null);
  return { notice, notify, clear };
}
