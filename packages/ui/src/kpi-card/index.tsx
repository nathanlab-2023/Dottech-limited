'use client';
import { motion } from 'motion/react';
import { Card } from '../card';

export function KpiCard({ label, value, delta }: { label: string; value: string; delta: string }) {
  return (
    <Card>
      <p className="text-sm text-white/50">{label}</p>
      <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mt-2 font-dot-brand text-4xl text-white">
        {value}
      </motion.p>
      <p className="mt-2 text-sm text-dot-green">{delta}</p>
    </Card>
  );
}
