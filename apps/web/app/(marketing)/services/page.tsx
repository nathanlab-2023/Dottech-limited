import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { getPublishedServices } from '@/lib/catalogue';

export const metadata: Metadata = {
  title: 'Technology services for infrastructure, cybersecurity and digital growth in Kenya',
  description:
    'Explore Dot Tech technology services for infrastructure, cybersecurity, software, AI, interior design, smart workplace systems and business transformation in Kenya.',
  keywords: [
    'IT services Kenya',
    'cybersecurity services Kenya',
    'network infrastructure Kenya',
    'software solutions Kenya',
    'AI consulting Kenya',
    'smart workplace design Kenya',
  ],
  alternates: { canonical: '/services' },
};

export const dynamic = 'force-dynamic';

export default async function ServicesPage() {
  const services = await getPublishedServices();
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12"><div className="max-w-4xl"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Services</p><h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Connected capabilities for modern organizations.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">Infrastructure, software, cybersecurity, AI, interior design, smart workplace integration and training—connected around your business priorities.</p></div></section>
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12"><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{services.map((service) => <Link key={service.slug} href={`/services/${service.slug}`} className="group"><Card className="h-full min-h-[300px] transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-dot-green/30"><p className="text-sm text-white/40">{service.number}</p><h2 className="mt-4 font-dot-brand text-3xl text-white">{service.shortTitle}</h2><p className="mt-4 text-white/70 leading-7">{service.summary}</p><div className="mt-6 flex flex-wrap gap-2">{service.capabilities.slice(0, 3).map((capability) => <span key={capability} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/65">{capability}</span>)}</div><span className="mt-7 inline-flex text-sm font-semibold text-dot-green">Explore service →</span></Card></Link>)}</div></section>
      <section className="border-t border-white/10 bg-white/[0.015]"><div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12"><SectionHeading eyebrow="Service model" title="Strategy, delivery and support from the first conversation to long-term enablement." body="Every engagement is designed to connect planning, implementation and operational readiness into a single accountable model." /><div className="mt-12 grid gap-6 md:grid-cols-3">{[['Assess', 'Understand the operational, business and technology context behind the challenge.'], ['Design', 'Map the right mix of services, systems and delivery model for real-world execution.'], ['Deliver', 'Implement, support and build institutional readiness around the solution.']].map(([title, copy]) => <Card key={title} className="min-h-[220px]"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">{title}</p><p className="mt-6 text-white/70 leading-7">{copy}</p></Card>)}</div></div></section>
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12"><div className="rounded-dot-xl border border-dot-green/20 bg-gradient-to-r from-dot-green/10 via-transparent to-transparent p-8 md:p-12"><div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Need a tailored solution?</p><h2 className="mt-4 font-dot-brand text-4xl text-white">Tell us what your organization is trying to improve.</h2></div><Link href="/request-a-consultation"><Button>Request a consultation</Button></Link></div></div></section>
    </main>
  );
}
