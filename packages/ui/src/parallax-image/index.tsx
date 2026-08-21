'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
};

export function ParallaxImage({ src, alt, className = '' }: ParallaxImageProps) {
  const reducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reducedMotion ? ['0%', '0%'] : ['-6%', '6%']);

  return (
    <div ref={containerRef} className="h-full overflow-hidden">
      <motion.img src={src} alt={alt} style={{ y }} className={`h-[112%] w-full object-cover ${className}`} />
    </div>
  );
}
