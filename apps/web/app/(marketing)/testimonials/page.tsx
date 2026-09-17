import Link from 'next/link';
import { Button } from '@dottech/ui/button';
import { SectionHeading } from '@dottech/ui/section-heading';

export const dynamic = 'force-dynamic';

type Testimonial = {
  id: string;
  title: string;
  body: {
    personName?: string;
    jobTitle?: string;
    organization?: string;
    quote?: string;
  };
};

async function getPublishedTestimonials(): Promise<Testimonial[]> {
  const apiUrl = process.env.API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? 'http://api:4000';
  try {
    const response = await fetch(`${apiUrl.replace(/\/$/, '')}/v1/content/published?type=TESTIMONIAL&limit=12`, { cache: 'no-store' });
    if (!response.ok) return [];
    const payload = await response.json() as { items?: Testimonial[] };
    return Array.isArray(payload.items) ? payload.items : [];
  } catch {
    return [];
  }
}

export default async function TestimonialsPage() {
  const testimonials = await getPublishedTestimonials();

  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="max-w-4xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Client voice</p>
          <h1 className="mt-5 font-dot-brand text-5xl leading-none md:text-6xl">What our clients say.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/65">Approved client experiences from the Dot Tech editorial workflow.</p>
        </div>

        {testimonials.length > 0 ? (
          <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => (
              <article key={testimonial.id} className="rounded-dot-xl border border-white/10 bg-white/[0.025] p-7">
                <p className="text-lg leading-8 text-white/80">“{testimonial.body.quote ?? ''}”</p>
                <div className="mt-8 border-t border-white/10 pt-5">
                  <p className="font-semibold text-white">{testimonial.body.personName ?? testimonial.title}</p>
                  {(testimonial.body.jobTitle || testimonial.body.organization) && (
                    <p className="mt-1 text-sm text-white/45">{[testimonial.body.jobTitle, testimonial.body.organization].filter(Boolean).join(' · ')}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="mt-14 rounded-dot-xl border border-white/10 bg-white/[0.025] p-10 text-center md:p-16">
            <p className="text-sm text-white/45">No published testimonials are available yet.</p>
            <p className="mt-3 text-sm text-white/35">Approved client stories added through the admin editorial workflow will appear here automatically.</p>
          </div>
        )}
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 text-center md:px-10 lg:px-12">
          <SectionHeading eyebrow="Work with Dot Tech" title="Have a technology or workplace challenge to solve?" body="Tell us what you are trying to improve and our team can help shape the right approach." />
          <div className="mt-8"><Link href="/request-a-consultation"><Button>Request a consultation</Button></Link></div>
        </div>
      </section>
    </main>
  );
}
