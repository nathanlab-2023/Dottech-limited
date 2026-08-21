'use client';
import { motion } from 'motion/react';

export function Timeline({ items }: { items: { year: string; title: string; body: string }[] }) {
  return (
    <div className="relative border-l border-dot-green/20 pl-8">
      {items.map((item, i) => (
        <motion.div key={item.year} initial={{ opacity: 0, x: -12 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-15%' }} transition={{ delay: i * 0.08 }} className="relative pb-10 last:pb-0">
          <span className="absolute -left-[37px] top-1 h-3 w-3 rounded-full bg-dot-green shadow-dot-glow" />
          <p className="text-xs uppercase tracking-[.2em] text-dot-green">{item.year}</p>
          <h3 className="mt-2 font-dot-brand text-2xl text-white">{item.title}</h3>
          <p className="mt-2 text-white/60 leading-7">{item.body}</p>
        </motion.div>
      ))}
    </div>
  );
}
