'use client';
import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export function Accordion({ items }: { items: { title: string; body: string }[] }) {
  const [active, setActive] = useState<number | null>(0);
  return (
    <div className="divide-y divide-white/10">
      {items.map((it, i) => (
        <div key={it.title}>
          <button className="flex w-full items-center justify-between py-5 text-left font-semibold" onClick={() => setActive(active === i ? null : i)}>
            <span>{it.title}</span>
            <ChevronDown className={active === i ? 'rotate-180 text-dot-green' : 'text-white/40'} size={18} />
          </button>
          {active === i && (
            <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="pb-5 text-white/60 leading-7">
              {it.body}
            </motion.p>
          )}
        </div>
      ))}
    </div>
  );
}
