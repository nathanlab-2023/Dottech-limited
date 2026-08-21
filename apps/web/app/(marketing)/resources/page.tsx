import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';

const resources = [
  { title: 'Technology roadmaps', description: 'A practical view of how modernization, integration and adoption can be sequenced with minimal disruption.' },
  { title: 'Cyber resilience playbooks', description: 'Guidance for securing operations, improving readiness and responding to critical security events more effectively.' },
  { title: 'Smart workplace design brief', description: 'How to align workplace layout, infrastructure and digital experience with operational performance.' },
];

export default function ResourcesPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Resources</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Practical guidance for digital decisions.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 md:grid-cols-3">
          {resources.map((resource) => (
            <Card key={resource.title} className="min-h-[240px]">
              <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Resource</p>
              <h2 className="mt-5 font-dot-brand text-3xl text-white">{resource.title}</h2>
              <p className="mt-4 text-white/70 leading-7">{resource.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Download and learn" title="Decision-support content built for teams planning transformation." body="The right transition plan balances business objectives, operational realities and technology adoption readiness." />
          <div className="mt-10 flex">
            <Button>Request the resource pack</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
