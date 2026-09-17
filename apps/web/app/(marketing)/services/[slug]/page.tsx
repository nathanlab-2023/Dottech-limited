import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { services, industries, findServiceBySlug } from '@/lib/site-content';

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = findServiceBySlug(slug);
  if (!service) notFound();

  const relatedIndustries = industries.filter((industry) => service.industries.some((name) => name.toLowerCase().includes(industry.title.split(' ')[0].toLowerCase()))).slice(0, 6);

  return (
    <main className="bg-dot-charcoal text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(5,232,163,0.16),transparent_38%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <Link href="/services" className="text-sm text-dot-green">← All services</Link>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Service {service.number}</p>
          <h1 className="mt-5 max-w-4xl font-dot-brand text-5xl leading-[0.95] md:text-7xl">{service.title}</h1>
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/65">{service.description}</p>
          <div className="mt-9"><Button>Request a consultation</Button></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading eyebrow="What we deliver" title="Capabilities designed to work together." body={service.summary} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {service.capabilities.map((capability) => (
            <Card key={capability} className="min-h-[100px]">
              <p className="text-sm font-medium leading-6 text-white/80">{capability}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Industries" title="Where this capability creates value." body="Explore the industry contexts where this service can be combined with other Dot Tech disciplines." />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {relatedIndustries.map((industry) => (
              <Link key={industry.slug} href={`/industries/${industry.slug}`}>
                <Card className="h-full min-h-[180px] hover:border-dot-green/30">
                  <p className="font-dot-brand text-2xl text-white">{industry.title}</p>
                  <p className="mt-3 text-sm leading-7 text-white/65">{industry.summary}</p>
                  <span className="mt-5 inline-flex text-sm font-semibold text-dot-green">Explore industry →</span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {service.slug === 'interior-design' && (
        <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Design × technology</p>
              <h2 className="mt-4 font-dot-brand text-4xl md:text-5xl">Spaces designed for how modern organizations work.</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/65">From office interiors and space planning to ICT rooms, boardrooms and smart workplace integration, Dot Tech brings design and technology into one coordinated delivery model.</p>
            </div>
            <Card className="min-h-[300px] bg-[linear-gradient(135deg,rgba(4,186,120,0.16),rgba(23,25,25,0.92)_55%,rgba(5,232,163,0.08))]">
              <div className="grid gap-3 sm:grid-cols-2">
                {['Office interiors', 'Space planning', 'Boardrooms', 'ICT rooms', 'Furniture & fit-outs', 'Smart workplace integration'].map((item) => <div key={item} className="rounded-dot-md border border-white/10 bg-black/10 p-4 text-sm text-white/75">{item}</div>)}
              </div>
            </Card>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10 lg:px-12">
        <div className="rounded-dot-xl border border-dot-green/25 bg-dot-green/5 p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Start a conversation</p>
          <h2 className="mt-4 max-w-3xl font-dot-brand text-4xl md:text-5xl">Build the right {service.shortTitle.toLowerCase()} strategy for your organization.</h2>
          <div className="mt-8"><Button>Request a consultation</Button></div>
        </div>
      </section>
    </main>
  );
}
