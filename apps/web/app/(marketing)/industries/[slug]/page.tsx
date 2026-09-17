import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { industries, services, findIndustryBySlug } from '@/lib/site-content';

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }));
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const industry = findIndustryBySlug(slug);
  if (!industry) notFound();

  const relatedServices = services.filter((service) => service.industries.some((name) => name.toLowerCase().includes(industry.title.split(' ')[0].toLowerCase()))).slice(0, 6);

  return (
    <main className="bg-dot-charcoal text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_20%,rgba(5,232,163,0.14),transparent_38%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <Link href="/industries" className="text-sm text-dot-green">← All industries</Link>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">{industry.title}</p>
          <h1 className="mt-5 max-w-4xl font-dot-brand text-5xl leading-[0.95] md:text-7xl">Technology built around {industry.title.toLowerCase()}.</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/65">{industry.description}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            {industry.focus.map((item) => <span key={item} className="rounded-full border border-dot-green/25 bg-dot-green/10 px-4 py-2 text-sm text-white/75">{item}</span>)}
          </div>
          <div className="mt-9"><Button>Request a consultation</Button></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading eyebrow="Relevant capabilities" title="Connected services for the way your organization operates." body="Bring the right technology disciplines together instead of managing disconnected vendors and systems." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {relatedServices.map((service) => (
            <Link key={service.slug} href={`/services/${service.slug}`}>
              <Card className="h-full min-h-[210px] transition-transform duration-300 hover:-translate-y-1 hover:border-dot-green/30">
                <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Service</p>
                <h2 className="mt-4 font-dot-brand text-2xl text-white">{service.title}</h2>
                <p className="mt-4 text-sm leading-7 text-white/65">{service.summary}</p>
                <span className="mt-6 inline-flex text-sm font-semibold text-dot-green">Explore service →</span>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Why Dot Tech" title="One accountable team across technology, infrastructure and people." body="Our multidisciplinary approach lets organizations solve connected operational problems with a coordinated technology strategy." />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="rounded-dot-xl border border-dot-green/25 bg-dot-green/5 p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Ready to start?</p>
          <h2 className="mt-4 max-w-3xl font-dot-brand text-4xl md:text-5xl">Let's design a technology strategy for {industry.title.toLowerCase()}.</h2>
          <div className="mt-8"><Button>Talk to Dot Tech</Button></div>
        </div>
      </section>
    </main>
  );
}
