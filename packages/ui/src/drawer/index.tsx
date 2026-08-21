'use client';
import type { ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';

export function Drawer({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[100] bg-black/60" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.aside initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 320, damping: 30 }} className="ml-auto h-full w-full max-w-sm border-l border-white/10 bg-dot-charcoal p-6" onClick={(e) => e.stopPropagation()}>
            {children}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
