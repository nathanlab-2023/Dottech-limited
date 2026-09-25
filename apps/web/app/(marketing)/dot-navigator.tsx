'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const capabilities = [
  { slug: 'artificial-intelligence-data', label: 'AI & Data', shortLabel: 'AI / DATA', description: 'Turn information into operational insight through analytics, automation and intelligent systems.', x: 50, y: 10 },
  { slug: 'cybersecurity', label: 'Cybersecurity', shortLabel: 'SECURITY', description: 'Protect critical operations with risk, monitoring, governance and response capability.', x: 14, y: 38 },
  { slug: 'software-cloud-digital', label: 'Software & Cloud', shortLabel: 'SOFTWARE', description: 'Modernize systems, workflows and cloud environments around how your organization works.', x: 86, y: 38 },
  { slug: 'interior-design', label: 'Interior Design', shortLabel: 'INTERIOR', description: 'Connect space, technology and people through intelligent workplace design.', x: 76, y: 76 },
  { slug: 'technology-infrastructure', label: 'Infrastructure', shortLabel: 'INFRASTRUCTURE', description: 'Build resilient foundations across connectivity, systems, hardware and integration.', x: 24, y: 76 },
  { slug: 'technical-training', label: 'Training & Capacity', shortLabel: 'TRAINING', description: 'Make transformation sustainable through practical learning and capability development.', x: 50, y: 90 },
] as const;

type CapabilitySlug = (typeof capabilities)[number]['slug'];

export function DotNavigator() {
  const [selectedSlug, setSelectedSlug] = useState<CapabilitySlug>(capabilities[0].slug);
  const selected = capabilities.find((capability) => capability.slug === selectedSlug) ?? capabilities[0];
  const reducedMotion = useReducedMotion();

  return (
    <section aria-labelledby="dot-navigator-title" className="border-y border-white/10 bg-black/20">
      <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">The Dot navigator</p>
          <h2 id="dot-navigator-title" className="mt-4 font-dot-brand text-4xl text-white md:text-5xl">Six connected capabilities. One point of accountability.</h2>
          <p className="mt-4 text-lg leading-8 text-white/65">Select a capability to see where it fits in the complete transformation journey.</p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div className="relative mx-auto aspect-square w-full max-w-xl" role="tablist" aria-label="Dot Tech service capabilities">
            <div className="absolute inset-[10%] rounded-full border border-dot-green/20" aria-hidden="true" />
            <div className="absolute inset-[18%] rounded-full border border-dot-green/15" aria-hidden="true" />
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
              {capabilities.map((capability) => (
                <line
                  key={`${capability.slug}-line`}
                  x1="50"
                  y1="50"
                  x2={capability.x}
                  y2={capability.y}
                  stroke="rgba(5,232,163,0.35)"
                  strokeWidth="0.55"
                  strokeLinecap="round"
                />
              ))}
            </svg>

            <motion.div
              animate={{ scale: [1, 1.04, 1], opacity: [0.9, 1, 0.9] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-1/2 top-1/2 grid h-28 w-28 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-dot-green/60 bg-[radial-gradient(circle_at_center,rgba(5,232,163,0.22),rgba(23,25,25,0.95)_52%,rgba(5,232,163,0.06))] text-center shadow-[0_0_30px_rgba(5,232,163,0.18)] md:h-36 md:w-36"
            >
              <div className="absolute inset-3 rounded-full border border-dot-green/50" />
              <span className="relative font-dot-brand text-3xl tracking-[0.18em] text-dot-green md:text-5xl">DOT</span>
            </motion.div>

            {capabilities.map((capability) => {
              const active = selectedSlug === capability.slug;
              return (
                <button
                  key={capability.slug}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`dot-panel-${capability.slug}`}
                  onClick={() => setSelectedSlug(capability.slug)}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-2 py-2 text-center text-[10px] font-semibold tracking-[0.12em] transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dot-green md:px-3 md:text-[11px] ${active ? 'border-dot-green bg-dot-green text-dot-charcoal shadow-[0_0_22px_rgba(5,232,163,0.38)]' : 'border-white/15 bg-white/[0.04] text-white/70 hover:border-dot-green/60 hover:bg-dot-green/10 hover:text-white'}`}
                  style={{ left: `${capability.x}%`, top: `${capability.y}%` }}
                >
                  <span className="block md:hidden">{capability.shortLabel}</span>
                  <span className="hidden md:block">{capability.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={selected.slug}
              id={`dot-panel-${selected.slug}`}
              role="tabpanel"
              initial={reducedMotion ? false : { opacity: 0, x: 18, y: 8 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              exit={reducedMotion ? undefined : { opacity: 0, x: -18, y: 8 }}
              transition={{ duration: 0.26 }}
              className="rounded-dot-xl border border-dot-green/25 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.12))] p-6 shadow-dot-soft sm:p-8"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dot-green">Selected capability</p>
              <h3 className="mt-4 font-dot-brand text-3xl text-white md:text-4xl">{selected.label}</h3>
              <p className="mt-4 text-base leading-8 text-white/72 sm:text-lg">{selected.description}</p>
              <Link href={`/services/${selected.slug}`} className="mt-8 inline-flex rounded-dot-lg bg-dot-green px-5 py-3 font-semibold text-dot-charcoal transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dot-green">Explore service</Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
