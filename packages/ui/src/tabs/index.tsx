'use client';
import { useState, type ReactNode } from 'react';

export function Tabs({ items }: { items: { label: string; content: ReactNode }[] }) {
  const [active, setActive] = useState(0);
  return (
    <div>
      <div className="flex flex-wrap gap-2 border-b border-white/10 pb-2">
        {items.map((it, i) => (
          <button key={it.label} onClick={() => setActive(i)} className={`rounded-full px-4 py-2 text-sm ${active === i ? 'bg-dot-green text-dot-charcoal' : 'text-white/60 hover:text-white'}`}>
            {it.label}
          </button>
        ))}
      </div>
      <div className="pt-6">{items[active]?.content}</div>
    </div>
  );
}
