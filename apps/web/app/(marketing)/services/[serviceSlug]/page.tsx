import { notFound } from 'next/navigation';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { findServiceBySlug, services } from '@/lib/site-content';

export function generateStaticParams() {
  return services.map((service) => ({ serviceSlug: service.slug }));
}

export default function ServiceDetailPage({ params }: { params: { serviceSlug: string } }) {
  const service = findServiceBySlug(params.serviceSlug);

  if (!service) {
    notFound();
  }

  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">{service.number}</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">{service.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{service.description}</p>
          <div className="mt-8 flex gap-4">
            <Button>Request a consultation</Button>
            <Button variant="secondary">Explore related solutions</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="min-h-[220px]">
            <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Capabilities</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {service.capabilities.map((capability) => (
                <span key={capability} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/70">
                  {capability}
                </span>
              ))}
            </div>
          </Card>

          <Card className="min-h-[220px]">
            <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Industries served</p>
            <ul className="mt-6 space-y-3 text-white/70">
              {service.industries.map((industry) => (
                <li key={industry}>• {industry}</li>
              ))}
            </ul>
          </Card>
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Service approach" title="A practical model for sustainable transformation." body="The value of the service comes from connecting operational needs with architecture, adoption and measurable business outcomes." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ['Discover', 'Clarify business goals, constraints and operational realities.'],
              ['Build', 'Define the architecture, workflow and delivery model that fit the environment.'],
              ['Scale', 'Support implementation, adoption and ongoing optimization with accountability.'],
            ].map(([title, copy]) => (
              <Card key={title} className="min-h-[220px]">
                <p className="text-xs uppercase tracking-[0.2em] text-dot-green">{title}</p>
                <p className="mt-5 text-white/70 leading-7">{copy}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
