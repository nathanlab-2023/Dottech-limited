'use client';
import { motion } from 'motion/react';

export function ProjectCard({ title, sector, description }: { title: string; sector: string; description: string }) {
  return (
    <motion.article whileHover={{ y: -8 }} className="group overflow-hidden rounded-dot-lg border border-dot-green/20 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_38%,rgba(5,232,163,0.12))] shadow-dot-soft transition-[border-color,box-shadow] duration-300 hover:border-dot-green/45 hover:shadow-dot-glow">
      <div className="aspect-[16/10] bg-gradient-to-br from-dot-teal/25 via-white/[0.04] to-dot-charcoal relative">
        <div className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_center,rgba(5,232,163,.4)_1px,transparent_1px)] [background-size:22px_22px]" />
      </div>
      <div className="p-6">
        <p className="text-xs uppercase tracking-[.2em] text-dot-green">{sector}</p>
        <h3 className="mt-2 font-dot-brand text-2xl text-white">{title}</h3>
        <p className="mt-3 text-white/60 leading-7">{description}</p>
      </div>
    </motion.article>
  );
}
