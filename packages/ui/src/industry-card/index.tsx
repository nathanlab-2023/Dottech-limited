'use client';
import { motion } from 'motion/react';

export function IndustryCard({ title, description }: { title: string; description: string }) {
  return (
    <motion.article whileHover="hover" className="relative min-h-64 overflow-hidden rounded-dot-lg border border-dot-green/20 bg-dot-charcoal shadow-dot-soft transition-[border-color,box-shadow] duration-300 hover:border-dot-green/45 hover:shadow-dot-glow">
      <motion.div variants={{ hover: { scale: 1.05 } }} transition={{ duration: 0.5 }} className="absolute inset-0 bg-[linear-gradient(135deg,rgba(4,186,120,0.22),rgba(23,25,25,0.9)_42%,rgba(5,232,163,0.16))]" />
      <div className="relative flex h-full min-h-64 flex-col items-center justify-center p-6 text-center">
        <p className="font-dot-brand text-2xl text-white">{title}</p>
        <p className="mx-auto mt-2 max-w-md text-white/60">{description}</p>
      </div>
    </motion.article>
  );
}
