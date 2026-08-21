'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

export function TextReveal({ lines, className = '', lineClassName = '' }: { lines: ReactNode[]; className?: string; lineClassName?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <span className={`block ${className}`}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden">
          <motion.span
            initial={reducedMotion ? false : { opacity: 0, y: '110%' }}
            animate={reducedMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ delay: index * 0.11, duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
            className={`block ${lineClassName}`}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
