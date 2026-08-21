'use client';
import { Bot } from 'lucide-react';
import { motion } from 'motion/react';

export function AIOrb() {
  return (
    <motion.button
      aria-label="Open Dot Tech assistant"
      animate={{ boxShadow: ['0 0 0 0 rgba(5,232,163,.15)', '0 0 0 18px rgba(5,232,163,0)', '0 0 0 0 rgba(5,232,163,0)'] }}
      transition={{ duration: 4, repeat: Infinity }}
      className="grid h-14 w-14 place-items-center rounded-full bg-dot-green text-dot-charcoal"
    >
      <Bot size={22} />
    </motion.button>
  );
}
