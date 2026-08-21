import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';

const projects = [
  { title: 'Secure enterprise modernization', sector: 'Government', description: 'A connected infrastructure and security transformation that improved reliability and compliance posture.' },
  { title: 'Hybrid workplace enablement', sector: 'Corporate', description: 'Workspace redesign and systems integration that improved collaboration, access and daily operations.' },
  { title: 'Digital operations uplift', sector: 'Healthcare', description: 'Modernized core technology foundations to support service continuity and operational visibility.' },
];

export default function ProjectsPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Projects</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Proof that practical transformation creates measurable value.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 md:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.title} className="min-h-[260px]">
              <p className="text-xs uppercase tracking-[0.2em] text-dot-green">{project.sector}</p>
              <h2 className="mt-5 font-dot-brand text-3xl text-white">{project.title}</h2>
              <p className="mt-4 text-white/70 leading-7">{project.description}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Evidence" title="The work is designed to be measurable, accountable and sustainable." body="We focus on practical business outcomes and operational confidence, not just technology installation." />
        </div>
      </section>
    </main>
  );
}
