import Link from 'next/link';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { getPublishedCaseStudies, caseStudyText } from '@/lib/case-studies';

export const dynamic = 'force-dynamic';

export default async function ProjectsPage() {
  const projects = await getPublishedCaseStudies();
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Projects & case studies</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Published work, grounded in real delivery.</h1>
          <p className="mt-7 text-lg leading-8 text-white/65">Case studies are published from the Dot Tech content workflow. Internal projects never appear here unless a corresponding case study has been approved and published.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        {projects.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {projects.map((study) => {
              const summary = caseStudyText(study, 'summary', caseStudyText(study, 'description', 'Explore the published case study.'));
              const services = study.project?.services ?? [];
              const industries = study.project?.industries ?? [];
              return (
                <Link key={study.id} href={`/projects/${study.slug}`} className="group">
                  <Card className="h-full min-h-[280px] transition-colors group-hover:border-dot-green/40">
                    <div className="flex flex-wrap gap-2">
                      {industries.slice(0, 2).map(({ industry }) => <span key={industry.slug} className="rounded-full border border-white/10 px-3 py-1 text-[11px] uppercase tracking-[0.12em] text-dot-green">{industry.title}</span>)}
                    </div>
                    <h2 className="mt-5 font-dot-brand text-3xl text-white">{study.title}</h2>
                    {study.project?.organization?.name && <p className="mt-2 text-sm text-white/45">{study.project.organization.name}</p>}
                    <p className="mt-4 text-white/70 leading-7">{summary}</p>
                    {services.length > 0 && <p className="mt-5 text-xs uppercase tracking-[0.14em] text-white/40">{services.slice(0, 3).map(({ service }) => service.title).join(' · ')}</p>}
                    <span className="mt-6 inline-flex text-sm font-semibold text-dot-green">Read case study →</span>
                  </Card>
                </Link>
              );
            })}
          </div>
        ) : (
          <Card className="border-dashed bg-white/[0.015] p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-dot-green">No published case studies</p>
            <h2 className="mt-4 font-dot-brand text-3xl text-white">Published evidence will appear here.</h2>
            <p className="mt-4 max-w-2xl leading-7 text-white/60">There are currently no case studies in the published state. This page intentionally does not display placeholder or fabricated project claims.</p>
          </Card>
        )}
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Evidence" title="The work is designed to be measurable, accountable and sustainable." body="We focus on practical business outcomes and operational confidence, not just technology installation." />
        </div>
      </section>
    </main>
  );
}
