import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';

const solutions = [
  { title: 'Digital transformation', description: 'Modernize how operations, systems and teams connect around growth and continuity.' },
  { title: 'Smart office', description: 'Create efficient, connected and future-ready workplace environments that support performance.' },
  { title: 'Secure enterprise', description: 'Build resilient and compliant digital environments that reduce operational risk.' },
  { title: 'Business automation', description: 'Automate workflows across teams, systems and information flows to improve speed and consistency.' },
];

export default function SolutionsPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Solutions</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Business outcomes designed around how organizations actually work.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2">
          {solutions.map((solution) => (
            <Card key={solution.title} className="min-h-[220px]">
              <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Outcome</p>
              <h2 className="mt-5 font-dot-brand text-3xl text-white">{solution.title}</h2>
              <p className="mt-4 text-white/70 leading-7">{solution.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading eyebrow="How we solve" title="We connect strategy, delivery and adoption into one accountable model." body="The better the fit between business need and system design, the more sustainable the transformation becomes." />
        </div>
      </section>
    </main>
  );
}
