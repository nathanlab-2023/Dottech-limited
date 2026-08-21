import { notFound } from 'next/navigation';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { industries } from '@/lib/site-content';

export function generateStaticParams() {
  return industries.map((industry) => ({ industrySlug: industry.slug }));
}

export default function IndustryDetailPage({ params }: { params: { industrySlug: string } }) {
  const industry = industries.find((entry) => entry.slug === params.industrySlug);

  if (!industry) {
    notFound();
  }

  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Industry focus</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">{industry.title}</h1>
          <p className="mt-6 text-lg leading-8 text-white/70">{industry.description}</p>
          <div className="mt-8">
            <Button>Request a consultation</Button>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <Card className="min-h-[220px]">
          <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Key priorities</p>
          <div className="mt-6 flex flex-wrap gap-2">
            {industry.focus.map((item) => (
              <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-sm text-white/70">
                {item}
              </span>
            ))}
          </div>
        </Card>
      </section>
    </main>
  );
}
