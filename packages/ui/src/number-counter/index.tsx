'use client';

import { useEffect, useState } from 'react';
import { useReducedMotion } from 'motion/react';

export function NumberCounter({ value, suffix = '', decimals = 0, duration = 1400, className = '' }: { value: number; suffix?: string; decimals?: number; duration?: number; className?: string }) {
  const reducedMotion = useReducedMotion();
  const [current, setCurrent] = useState(reducedMotion ? value : 0);

  useEffect(() => {
    if (reducedMotion) {
      setCurrent(value);
      return;
    }

    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCurrent(value * eased);
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [duration, reducedMotion, value]);

  return <span className={className}>{current.toFixed(decimals)}{suffix}</span>;
}
