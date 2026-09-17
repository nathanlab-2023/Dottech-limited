import Link from 'next/link';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { IndustryCard } from '@dottech/ui/industry-card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { ServiceCard } from '@dottech/ui/service-card';
import { DotPattern } from '@dottech/ui/dot-pattern';
import { MotionReveal } from '@dottech/ui/motion-reveal';
import { NumberCounter } from '@dottech/ui/number-counter';
import { ParallaxImage } from '@dottech/ui/parallax-image';
import { TextReveal } from '@dottech/ui/text-reveal';
import { DotNavigator } from './dot-navigator';
import { industries, services } from '@/lib/site-content';

const featuredIndustries = industries.slice(0, 6);
const featuredServices = services;

export default function HomePage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,25,25,0.98)_0%,rgba(23,25,25,0.82)_42%,rgba(23,25,25,0.3)_100%),url('/images/city-infrastructure.jpg')] bg-cover bg-center" />
        <DotPattern />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <div className="grid items-center gap-12 pt-14 lg:grid-cols-[1.2fr_0.8fr] lg:pt-20">
            <div>
              <p className="reveal-up text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">The one point for complete technology solutions</p>
              <h1 className="mt-6 max-w-3xl font-dot-brand text-5xl leading-[0.92] text-white md:text-6xl xl:text-7xl"><TextReveal lines={['Your Partner in', <span key="transformation" className="bg-gradient-to-r from-white via-dot-green to-white bg-clip-text text-transparent">Technological Transformation</span>]} /></h1>
              <p className="reveal-up reveal-up-delay-2 mt-6 max-w-xl text-lg leading-8 text-white/70">One partner for infrastructure, software, cybersecurity, interior and smart workplace design, AI and training. One strategy. One accountable team.</p>
              <div className="reveal-up reveal-up-delay-2 mt-8 flex flex-wrap gap-4"><Link href="/services"><Button>Explore services</Button></Link><Link href="/request-a-consultation"><Button variant="secondary">Talk to an expert</Button></Link></div>
            </div>
            <div className="reveal-up relative mx-auto w-full max-w-lg overflow-hidden rounded-dot-xl border border-dot-green/30 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.12))] p-4 shadow-dot-soft backdrop-blur-sm">
              <div className="hero-glow absolute -top-6 right-12 h-20 w-20 rounded-full border border-dot-green/30 bg-dot-green/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-dot-lg border border-white/10 bg-black/20"><ParallaxImage src="/images/cyber-network.jpg" alt="Dot Tech cyber and infrastructure systems" className="h-[360px]" /><div className="absolute inset-0 bg-gradient-to-t from-dot-charcoal via-dot-charcoal/10 to-transparent" /><div className="absolute inset-x-5 bottom-5 grid gap-3"><div className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/80 px-4 py-3 backdrop-blur-sm"><div className="flex items-center justify-between text-sm text-white/75"><span>Infrastructure resilience</span><NumberCounter value={98.4} suffix="%" decimals={1} className="text-dot-green" /></div></div><div className="grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-[0.18em] text-white/60"><div className="rounded-dot-sm border border-dot-green/20 bg-dot-charcoal/70 px-3 py-2">Secure</div><div className="rounded-dot-sm border border-dot-green/20 bg-dot-charcoal/70 px-3 py-2">Smart</div><div className="rounded-dot-sm border border-dot-green/20 bg-dot-charcoal/70 px-3 py-2">Scalable</div></div></div></div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8 pt-6 md:px-10 lg:px-12"><div className="grid gap-4 md:grid-cols-3">{[['Connected infrastructure', '/images/data-centre.jpg'], ['Intelligent operations', '/images/technical-team.jpg'], ['Workplace innovation', '/images/team-collaboration.jpg']].map(([title, image]) => <MotionReveal key={title} className="overflow-hidden rounded-dot-xl border border-dot-green/20 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.12))] shadow-dot-soft"><div className="h-40"><ParallaxImage src={image} alt={title} /></div><div className="px-4 py-4 text-sm font-medium text-white/80">{title}</div></MotionReveal>)}</div></section>
      <DotNavigator />

      <section id="services" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading eyebrow="Our service divisions" title="Connected capabilities across infrastructure, design, data, security and transformation." body="Dot Tech brings strategy, delivery and support together across the full technology lifecycle." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{featuredServices.map((service, index) => <MotionReveal key={service.slug} delay={index * 0.06}><Link href={`/services/${service.slug}`}><ServiceCard number={service.number} title={service.title} description={service.summary} /></Link></MotionReveal>)}</div>
      </section>

      <section className="border-y border-dot-green/20 bg-dot-green/[0.035]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><div className="grid items-center gap-10 lg:grid-cols-[0.9fr_1.1fr]"><div><p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Interior Design × Technology</p><h2 className="mt-4 font-dot-brand text-4xl md:text-5xl">Spaces designed for how modern organizations work.</h2><p className="mt-5 max-w-xl text-base leading-8 text-white/65">Commercial interiors, space planning, boardrooms, furniture, ICT rooms and smart workplace integration—designed and delivered as one connected environment.</p><div className="mt-8"><Link href="/services/interior-design"><Button>Explore Interior Design</Button></Link></div></div><Card className="min-h-[320px] bg-[linear-gradient(135deg,rgba(4,186,120,0.16),rgba(23,25,25,0.92)_55%,rgba(5,232,163,0.08))]"><div className="grid gap-3 sm:grid-cols-2">{['Office interiors', 'Space planning', 'Boardrooms', 'ICT rooms', 'Furniture & fit-outs', 'Smart workplace integration'].map((item) => <div key={item} className="rounded-dot-md border border-white/10 bg-black/10 p-5 text-sm text-white/75">{item}</div>)}</div></Card></div></div>
      </section>

      <section id="solutions" className="border-b border-white/10 bg-white/[0.015]"><div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="Integrated solutions" title="Business outcomes designed around how organizations actually work." body="We combine technology disciplines to improve resilience, productivity and long-term strategic capacity." /><div className="mt-12 grid gap-6 lg:grid-cols-3">{[['Digital transformation', 'Modernize systems, workflows and data into a connected operating model.'], ['Smart workplace', 'Create work environments that are secure, scalable and ready for modern collaboration.'], ['Secure enterprise', 'Protect operations with governance, monitoring and resilient infrastructure.']].map(([title, copy]) => <Card key={title} className="min-h-[220px]"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-dot-green">Outcome</p><h3 className="mt-4 font-dot-brand text-3xl text-white">{title}</h3><p className="mt-4 leading-7 text-white/65">{copy}</p></Card>)}</div></div></section>

      <section id="industries" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading eyebrow="Who we serve" title="Technology shaped around your industry" body="From hospitality and NGOs to BFSI, government, enterprise and growing businesses, Dot Tech adapts technology delivery to each operating environment." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{featuredIndustries.map((industry, index) => <MotionReveal key={industry.slug} delay={index * 0.05}><Link href={`/industries/${industry.slug}`}><IndustryCard title={industry.title} description={industry.description} /></Link></MotionReveal>)}</div>
        <div className="mt-8 text-center"><Link href="/industries" className="text-sm font-semibold text-dot-green hover:text-white">Explore all industries →</Link></div>
      </section>

      <section className="border-y border-white/10 bg-black/20"><div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="Client voice" title="Trusted technology delivery, backed by client experience." body="Client testimonials will be published here as approved through the Dot Tech content workflow." /><div className="mt-10 rounded-dot-xl border border-white/10 bg-white/[0.025] p-8 text-center text-sm text-white/50">No published testimonials yet. Approved client stories will appear here automatically.</div></div></section>

      <section id="insights" className="border-t border-white/10 bg-black/20"><div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="Insights & resources" title="Expert guidance for better technology decisions." body="Explore practical perspectives on modernization, resilience, workplace enablement and operational transformation." /></div></section>
      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><div className="rounded-dot-xl border border-dot-green/25 bg-[linear-gradient(135deg,rgba(4,186,120,0.2),rgba(23,25,25,0.94)_42%,rgba(5,232,163,0.14))] p-8 shadow-dot-soft md:p-12"><div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between"><div><p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Ready to begin?</p><h2 className="mt-4 font-dot-brand text-4xl text-white md:text-5xl">Talk to Dot Tech about your next technology move.</h2></div><Link href="/request-a-consultation"><Button>Request a consultation</Button></Link></div></div></section>
    </main>
  );
}
