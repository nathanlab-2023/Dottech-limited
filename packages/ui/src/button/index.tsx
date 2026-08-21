'use client';
import { motion, type HTMLMotionProps } from 'motion/react';
import { buttonHover, buttonTap } from '@dottech/animations';

type ButtonProps = HTMLMotionProps<'button'> & {
  variant?: 'primary' | 'secondary' | 'ghost';
};

export function Button({ children, variant = 'primary', className = '', ...props }: ButtonProps) {
  const styles = variant === 'primary'
    ? 'bg-dot-green text-dot-charcoal'
    : variant === 'secondary'
      ? 'border border-dot-teal text-white bg-transparent'
      : 'text-dot-green bg-transparent';
  return <motion.button {...props} whileHover={buttonHover} whileTap={buttonTap} className={`rounded-dot-lg px-6 py-3 font-semibold tracking-tight transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dot-green ${styles} ${className}`}>{children}</motion.button>;
}
