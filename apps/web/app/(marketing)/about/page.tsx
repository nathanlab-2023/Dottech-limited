import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';

const values = [
  { title: 'Business-first thinking', description: 'We translate technology into operating impact, not just implementation complexity.' },
  { title: 'Human-centered delivery', description: 'Every system and solution is shaped around user experience, adoption and practical outcomes.' },
  { title: 'Resilience by design', description: 'Our solutions are built to be secure, scalable and sustainable over the long term.' },
];

const milestones = [
  { number: '01', title: 'Strategy', body: 'We begin with business context, risk and opportunity mapping to define where change should happen first.' },
  { number: '02', title: 'Design', body: 'We shape the target operating model, technical architecture and user journey before deployment.' },
  { number: '03', title: 'Delivery', body: 'Our teams implement with accountability, governance and practical support across the full lifecycle.' },
  { number: '04', title: 'Enablement', body: 'We build internal adoption, knowledge transfer and long-term capability so change lasts.' },
];

export default function AboutPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="min-w-0 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">About Dot Tech</p>
            <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Technology transformation built around people, process and performance.</h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Dot Tech works with organizations that need more than a vendor relationship. We bring the strategic insight, operational understanding and technical depth to guide meaningful digital change.</p>
          </div>
          <figure className="relative aspect-[4/3] overflow-hidden rounded-dot-xl border border-white/10 bg-black/20">
            <img src="/images/hero-people-office.jpg" alt="People collaborating in a modern technology-enabled workplace" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-dot-charcoal/55 via-transparent to-transparent" />
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <SectionHeading
          eyebrow="Our approach"
          title="A multidisciplinary model for real-world transformation."
          body="We connect infrastructure, software, cybersecurity, data and workplace strategy so organizations can modernize without fragmentation."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {values.map((value) => (
            <Card key={value.title} className="min-h-[220px]">
              <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Value</p>
              <h2 className="mt-5 font-dot-brand text-3xl text-white">{value.title}</h2>
              <p className="mt-4 text-white/70 leading-7">{value.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading
            eyebrow="How we work"
            title="A clear delivery model, from strategy to adoption."
            body="Transformation works best when it is structured, accountable and aligned to operational realities. We help teams move with clarity at every stage."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {milestones.map((step) => (
              <Card key={step.number} className="min-h-[220px]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dot-green">{step.number}</p>
                <h3 className="mt-4 font-dot-brand text-2xl text-white">{step.title}</h3>
                <p className="mt-4 text-white/70 leading-7">{step.body}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
