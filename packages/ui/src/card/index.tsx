'use client';
import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { cardHover } from '@dottech/animations';

export function Card({ children, className = '', interactive = true }: { children: ReactNode; className?: string; interactive?: boolean }) {
  return <motion.div layout="position" whileHover={interactive ? cardHover : undefined} whileFocus={interactive ? { y: -4, transition: { duration: 0.18 } } : undefined} className={`relative overflow-hidden rounded-dot-lg border border-dot-green/20 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_38%,rgba(5,232,163,0.12))] p-6 text-center shadow-dot-soft backdrop-blur-sm transition-[border-color,box-shadow] duration-300 before:pointer-events-none before:absolute before:inset-0 before:bg-[radial-gradient(circle_at_top_right,rgba(5,232,163,0.16),transparent_34%)] before:content-[''] hover:border-dot-green/45 hover:shadow-dot-glow ${className}`}>{children}</motion.div>;
}
