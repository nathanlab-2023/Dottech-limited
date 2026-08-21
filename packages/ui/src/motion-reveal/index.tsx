'use client';
import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

type MotionRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  once?: boolean;
  margin?: `${number}%` | `${number}px`;
  amount?: number | 'some' | 'all';
};

export function MotionReveal({ children, className = '', delay = 0, duration = 0.52, once = true, margin = '-10%', amount = 'some' }: MotionRevealProps) {
  const reducedMotion = useReducedMotion();

  return <motion.div initial={reducedMotion ? false : { opacity: 0, y: 28, filter: 'blur(6px)' }} whileInView={reducedMotion ? undefined : { opacity: 1, y: 0, filter: 'blur(0px)' }} viewport={{ once, margin, amount }} transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }} className={className}>{children}</motion.div>;
}
