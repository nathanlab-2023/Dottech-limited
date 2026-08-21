import Link from 'next/link';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { industries } from '@/lib/site-content';

export default function IndustriesPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Industries</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Technology shaped around your industry.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry) => (
            <Link key={industry.slug} href={`/industries/${industry.slug}`}>
              <Card className="group h-full min-h-[260px] transition-transform duration-300">
                <p className="font-dot-brand text-3xl text-white">{industry.title}</p>
                <p className="mt-4 text-white/70 leading-7">{industry.summary}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {industry.focus.slice(0, 2).map((item) => (
                    <span key={item} className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-white/65">
                      {item}
                    </span>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Industry approach" title="One connected model across many operational contexts." body="The right technology strategy depends on the realities of the sector, the regulatory environment and the business model behind it." />
        </div>
      </section>
    </main>
  );
}
