'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const capabilities = [
  { slug: 'artificial-intelligence-data', label: 'AI & Data', shortLabel: 'AI / DATA', description: 'Turn information into operational insight through analytics, automation and intelligent systems.', position: 'top' },
  { slug: 'cybersecurity', label: 'Cybersecurity', shortLabel: 'SECURITY', description: 'Protect critical operations with risk, monitoring, governance and response capability.', position: 'left' },
  { slug: 'software-cloud-digital', label: 'Software & Cloud', shortLabel: 'SOFTWARE', description: 'Modernize systems, workflows and cloud environments around how your organization works.', position: 'right' },
  { slug: 'smart-workplace', label: 'Smart Workplace', shortLabel: 'WORKPLACE', description: 'Connect space, technology and people through intelligent workplace design.', position: 'bottom-right' },
  { slug: 'technology-infrastructure', label: 'Infrastructure', shortLabel: 'INFRASTRUCTURE', description: 'Build resilient foundations across connectivity, systems, hardware and integration.', position: 'bottom-left' },
  { slug: 'technical-training', label: 'Training & Capacity', shortLabel: 'TRAINING', description: 'Make transformation sustainable through practical learning and capability development.', position: 'bottom' },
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
            <div className="absolute left-1/2 top-1/2 grid h-36 w-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-dot-green bg-dot-charcoal text-center shadow-dot-glow md:h-44 md:w-44">
              <span className="font-dot-brand text-4xl text-dot-green md:text-5xl">DOT</span>
            </div>
            {capabilities.map((capability) => (
              <button
                key={capability.slug}
                type="button"
                role="tab"
                aria-selected={selectedSlug === capability.slug}
                aria-controls={`dot-panel-${capability.slug}`}
                onClick={() => setSelectedSlug(capability.slug)}
                className={`absolute w-32 -translate-x-1/2 rounded-full border px-3 py-3 text-center text-xs font-semibold tracking-[0.08em] transition focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dot-green md:w-40 ${selectedSlug === capability.slug ? 'border-dot-green bg-dot-green text-dot-charcoal shadow-dot-glow' : 'border-white/15 bg-white/[0.04] text-white/70 hover:border-dot-green/60 hover:text-white'} ${capability.position === 'top' ? 'left-1/2 top-0' : ''} ${capability.position === 'left' ? 'left-0 top-1/2 -translate-y-1/2' : ''} ${capability.position === 'right' ? 'right-0 top-1/2 translate-x-1/2 -translate-y-1/2' : ''} ${capability.position === 'bottom-right' ? 'bottom-0 right-[8%] translate-x-1/2' : ''} ${capability.position === 'bottom-left' ? 'bottom-0 left-[8%] -translate-x-1/2' : ''} ${capability.position === 'bottom' ? 'bottom-0 left-1/2' : ''}`}
              >
                <span className="md:hidden">{capability.shortLabel}</span>
                <span className="hidden md:inline">{capability.label}</span>
              </button>
            ))}
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-[68%] w-[68%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dot-green/20" aria-hidden="true" />
          </div>

          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={selected.slug} id={`dot-panel-${selected.slug}`} role="tabpanel" initial={reducedMotion ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={reducedMotion ? undefined : { opacity: 0, x: -18 }} transition={{ duration: 0.24 }} className="rounded-dot-xl border border-dot-green/25 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.12))] p-8 shadow-dot-soft">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dot-green">Selected capability</p>
              <h3 className="mt-4 font-dot-brand text-3xl text-white md:text-4xl">{selected.label}</h3>
              <p className="mt-4 text-lg leading-8 text-white/70">{selected.description}</p>
              <Link href={`/services/${selected.slug}`} className="mt-8 inline-flex rounded-dot-lg bg-dot-green px-5 py-3 font-semibold text-dot-charcoal transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-dot-green">Explore service</Link>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
