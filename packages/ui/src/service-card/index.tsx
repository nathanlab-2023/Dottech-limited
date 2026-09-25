'use client';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { Card } from '../card';

export function ServiceCard({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <Card className="group relative overflow-hidden">
      <div className="absolute left-1/2 top-6 h-2 w-2 -translate-x-1/2 rounded-full bg-dot-green shadow-dot-glow transition-transform duration-300 group-hover:scale-150" />
      <div className="pt-7 text-center">
        <p className="text-sm text-white/35">{number}</p>
        <h3 className="mt-3 font-dot-brand text-2xl text-white">{title}</h3>
        <p className="mt-3 text-white/60 leading-7">{description}</p>
        <motion.div className="mt-6 flex items-center justify-center gap-2 font-semibold text-dot-green" whileHover={{ y: -2 }}>
          <span>Explore</span>
          <ArrowUpRight size={17} />
        </motion.div>
      </div>
    </Card>
  );
}
