import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { caseStudyText, getPublishedCaseStudyBySlug } from '@/lib/case-studies';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);
  if (!study) return {};
  return {
    title: `${study.title} | Dot Tech`,
    description: caseStudyText(study, 'summary', 'Dot Tech published case study.'),
    alternates: { canonical: `/projects/${study.slug}` },
    openGraph: { title: study.title, description: caseStudyText(study, 'summary', 'Dot Tech published case study.'), type: 'article', url: `/projects/${study.slug}` },
  };
}

export default async function ProjectCaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = await getPublishedCaseStudyBySlug(slug);
  if (!study) notFound();

  const description = caseStudyText(study, 'description', caseStudyText(study, 'summary', ''));
  const challenge = caseStudyText(study, 'challenge');
  const approach = caseStudyText(study, 'approach');
  const outcome = caseStudyText(study, 'outcome');
  const services = study.project?.services ?? [];
  const industries = study.project?.industries ?? [];

  return (
    <main className="bg-dot-charcoal text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(5,232,163,0.16),transparent_38%)]" />
        <div className="relative mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <Link href="/projects" className="text-sm text-dot-green">← All case studies</Link>
          <p className="mt-10 text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Case study</p>
          <h1 className="mt-5 max-w-5xl font-dot-brand text-5xl leading-[0.95] md:text-7xl">{study.title}</h1>
          {study.project?.organization?.name && <p className="mt-5 text-base text-white/50">{study.project.organization.name}</p>}
          <p className="mt-7 max-w-3xl text-lg leading-8 text-white/65">{description}</p>
        </div>
      </section>

      {(services.length || industries.length) ? (
        <section className="border-b border-white/10 bg-white/[0.015]">
          <div className="mx-auto flex max-w-7xl flex-wrap gap-8 px-6 py-8 md:px-10 lg:px-12">
            {services.length > 0 && <div><p className="text-[11px] uppercase tracking-[0.18em] text-white/35">Services</p><div className="mt-3 flex flex-wrap gap-2">{services.map(({ service }) => <Link key={service.slug} href={`/services/${service.slug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/70 hover:border-dot-green/40 hover:text-white">{service.title}</Link>)}</div></div>}
            {industries.length > 0 && <div><p className="text-[11px] uppercase tracking-[0.18em] text-white/35">Industries</p><div className="mt-3 flex flex-wrap gap-2">{industries.map(({ industry }) => <Link key={industry.slug} href={`/industries/${industry.slug}`} className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-white/70 hover:border-dot-green/40 hover:text-white">{industry.title}</Link>)}</div></div>}
          </div>
        </section>
      ) : null}

      {(challenge || approach || outcome) && <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="Delivery" title="What changed and how it was delivered." body="The detail below is sourced from the approved case study record." /><div className="mt-12 grid gap-6 lg:grid-cols-3">{challenge && <Card><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Challenge</p><p className="mt-4 leading-8 text-white/70">{challenge}</p></Card>}{approach && <Card><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Approach</p><p className="mt-4 leading-8 text-white/70">{approach}</p></Card>}{outcome && <Card><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Outcome</p><p className="mt-4 leading-8 text-white/70">{outcome}</p></Card>}</div></section>}

      <section className="mx-auto max-w-7xl px-6 pb-24 md:px-10 lg:px-12"><div className="rounded-dot-xl border border-dot-green/25 bg-dot-green/5 p-8 md:p-12"><p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Start a conversation</p><h2 className="mt-4 max-w-3xl font-dot-brand text-4xl md:text-5xl">Discuss a similar transformation for your organization.</h2><div className="mt-8"><Link href="/request-a-consultation"><Button>Request a consultation</Button></Link></div></div></section>
    </main>
  );
}
