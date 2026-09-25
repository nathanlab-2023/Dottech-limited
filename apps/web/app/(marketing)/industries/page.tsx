import type { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { getPublishedIndustries } from '@/lib/catalogue';

export const metadata: Metadata = {
  title: 'Business technology solutions by industry in Kenya',
  description:
    'Discover how Dot Tech supports hospitality, BFSI, government, enterprise, NGOs and growing businesses with tailored digital, infrastructure and operational solutions.',
  keywords: [
    'technology solutions by industry Kenya',
    'business technology Kenya',
    'digital transformation Kenya',
    'cybersecurity for business Kenya',
    'IT support for enterprises Kenya',
  ],
  alternates: { canonical: 'https://dottechlimited.com/industries' },
};

export const dynamic = 'force-dynamic';

export default async function IndustriesPage() {
  const industries = await getPublishedIndustries();
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12"><div className="max-w-4xl"><p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Industries</p><h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Technology shaped around your industry.</h1><p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">From hospitality and NGOs to BFSI, government, enterprise and growing businesses, Dot Tech connects technology disciplines around the realities of each operating environment.</p></div></section>
      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12"><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{industries.map((industry) => <Link key={industry.slug} href={`/industries/${industry.slug}`} className="group"><Card className="h-full min-h-[280px] transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-dot-green/30"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-dot-green">Industry</p><p className="mt-3 font-dot-brand text-3xl text-white">{industry.title}</p><p className="mt-4 text-white/70 leading-7">{industry.summary}</p><div className="mt-6 flex flex-wrap gap-2">{industry.focus.slice(0, 3).map((item) => <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/65">{item}</span>)}</div><span className="mt-7 inline-flex text-sm font-semibold text-dot-green">Explore industry →</span></Card></Link>)}</div></section>
      <section className="border-t border-white/10 bg-white/[0.015]"><div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12"><SectionHeading eyebrow="Industry approach" title="One connected model across many operational contexts." body="The right technology strategy depends on the realities of the sector, the regulatory environment and the business model behind it." /></div></section>
    </main>
  );
}
