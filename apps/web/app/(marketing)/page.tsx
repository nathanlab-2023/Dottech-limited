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

const services = [
  { number: '01', title: 'Technology Infrastructure', description: 'Enterprise networks, connectivity, hardware lifecycle and resilient systems designed for continuity.' },
  { number: '02', title: 'Software & Cloud', description: 'Digital products, ERP/CRM alignment and cloud transformations that scale with business operations.' },
  { number: '03', title: 'AI & Data', description: 'Analytics, dashboards and intelligent systems that convert data into operational action.' },
  { number: '04', title: 'Cybersecurity', description: 'Risk, monitoring and governance frameworks that protect critical systems and people.' },
  { number: '05', title: 'Smart Workplace', description: 'Technology-enabled workspaces and fit-outs that improve productivity, experience and performance.' },
  { number: '06', title: 'Training & Capacity', description: 'Capacity-building programs and technical enablement that make transformation sustainable.' },
];

const industries = [
  { title: 'Government & Public Institutions', description: 'Connected infrastructure, secure service delivery and digital transformation for public operations.' },
  { title: 'Corporate Organizations', description: 'Integrated workplace, automation and systems modernization for growing enterprises.' },
  { title: 'Financial Institutions', description: 'Security, continuity and digital controls tailored for regulated environments.' },
  { title: 'Healthcare Providers', description: 'Dependable systems, secure connectivity and operational resilience across care environments.' },
  { title: 'Manufacturing Companies', description: 'Automation, data and infrastructure strategies built around production and process continuity.' },
  { title: 'SMEs & Growing Businesses', description: 'Scalable digital foundations that support expansion without unnecessary complexity.' },
];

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
              <h1 className="mt-6 max-w-3xl font-dot-brand text-5xl leading-[0.92] text-white md:text-6xl xl:text-7xl">
                <TextReveal lines={['Your Partner in', <span key="transformation" className="bg-gradient-to-r from-white via-dot-green to-white bg-clip-text text-transparent">Technological Transformation</span>]} />
              </h1>
              <p className="reveal-up reveal-up-delay-2 mt-6 max-w-xl text-lg leading-8 text-white/70">
                One partner for infrastructure, software, cybersecurity, smart workplace design, AI and training. One strategy. One accountable team.
              </p>
              <div className="reveal-up reveal-up-delay-2 mt-8 flex flex-wrap gap-4">
                <Button>Explore services</Button>
                <Button variant="secondary">Talk to an expert</Button>
              </div>
            </div>

            <div className="reveal-up relative mx-auto w-full max-w-lg overflow-hidden rounded-dot-xl border border-dot-green/30 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.12))] p-4 shadow-dot-soft backdrop-blur-sm">
              <div className="hero-glow absolute -top-6 right-12 h-20 w-20 rounded-full border border-dot-green/30 bg-dot-green/10 blur-2xl" />
              <div className="relative overflow-hidden rounded-dot-lg border border-white/10 bg-black/20">
                <ParallaxImage src="/images/cyber-network.jpg" alt="Dot Tech cyber and infrastructure systems" className="h-[360px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-dot-charcoal via-dot-charcoal/10 to-transparent" />
                <div className="absolute inset-x-5 bottom-5 grid gap-3">
                  <div className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/80 px-4 py-3 backdrop-blur-sm">
                    <div className="flex items-center justify-between text-sm text-white/75">
                      <span>Infrastructure resilience</span>
                      <NumberCounter value={98.4} suffix="%" decimals={1} className="text-dot-green" />
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-3 text-center text-xs uppercase tracking-[0.18em] text-white/60">
                    <div className="rounded-dot-sm border border-dot-green/20 bg-dot-charcoal/70 px-3 py-2">Secure</div>
                    <div className="rounded-dot-sm border border-dot-green/20 bg-dot-charcoal/70 px-3 py-2">Smart</div>
                    <div className="rounded-dot-sm border border-dot-green/20 bg-dot-charcoal/70 px-3 py-2">Scalable</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between px-2 text-xs uppercase tracking-[0.2em] text-white/40">
                <span>Scroll to explore</span>
                <span className="h-8 w-px animate-pulse bg-dot-green" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-8 pt-6 md:px-10 lg:px-12">
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { title: 'Connected infrastructure', image: '/images/data-centre.jpg' },
            { title: 'Intelligent operations', image: '/images/technical-team.jpg' },
            { title: 'Workplace innovation', image: '/images/team-collaboration.jpg' },
          ].map((item) => (
            <MotionReveal key={item.title} delay={0.08 * item.title.length / 10} className="overflow-hidden rounded-dot-xl border border-dot-green/20 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.12))] shadow-dot-soft">
              <div className="h-40"><ParallaxImage src={item.image} alt={item.title} /></div>
              <div className="px-4 py-4 text-sm font-medium text-white/80">{item.title}</div>
            </MotionReveal>
          ))}
        </div>
      </section>

      <DotNavigator />

      <section id="services" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading eyebrow="Six service divisions" title="Connected capabilities across infrastructure, data, security and transformation." body="Dot Tech brings strategy, delivery and support together across the full technology lifecycle." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => (
            <MotionReveal key={service.title} delay={index * 0.06}>
              <ServiceCard number={service.number} title={service.title} description={service.description} />
            </MotionReveal>
          ))}
        </div>
      </section>

      <section id="solutions" className="border-y border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Integrated solutions" title="Business outcomes designed around how organizations actually work." body="We combine technology disciplines to improve resilience, productivity and long-term strategic capacity." />

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              ['Digital transformation', 'Modernize systems, workflows and data into a connected operating model.'],
              ['Smart office', 'Create work environments that are secure, scalable and ready for hybrid collaboration.'],
              ['Secure enterprise', 'Protect operations with governance, monitoring and resilient infrastructure.'],
            ].map(([title, copy]) => (
              <MotionReveal key={title} delay={['Digital transformation', 'Smart office', 'Secure enterprise'].indexOf(title) * 0.08}>
                <Card className="min-h-[220px]">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dot-green">Outcome</p>
                <h3 className="mt-4 font-dot-brand text-3xl text-white">{title}</h3>
                <p className="mt-4 text-white/65 leading-7">{copy}</p>
                </Card>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="grid items-center gap-8 lg:grid-cols-[0.85fr_1.15fr]">
          <div className="h-80 overflow-hidden rounded-dot-xl border border-white/10">
            <ParallaxImage src="/images/team-collaboration.jpg" alt="Dot Tech teams collaborating around a technology transformation" />
          </div>
          <div>
            <SectionHeading eyebrow="The Dot philosophy" title="One point where technology, expertise and people converge." body="Organizations should not have to coordinate five to ten vendors to build a secure, modern workplace. Dot Tech brings the connected solution together under one accountable team." />
            <div className="mt-8 flex flex-wrap gap-3 text-sm text-white/75">
              <span className="rounded-full border border-dot-green/30 bg-dot-green/10 px-4 py-2">One partner</span>
              <span className="rounded-full border border-dot-green/30 bg-dot-green/10 px-4 py-2">One strategy</span>
              <span className="rounded-full border border-dot-green/30 bg-dot-green/10 px-4 py-2">One team</span>
              <span className="rounded-full border border-dot-green/30 bg-dot-green/10 px-4 py-2">One point of accountability</span>
            </div>
          </div>
        </div>
      </section>

      <section id="industries" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <SectionHeading eyebrow="Who we serve" title="Technology shaped around your industry" body="Each industry has unique operational challenges, regulatory requirements and delivery expectations. Dot Tech combines multidisciplinary expertise to deliver tailored, integrated solutions." />
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {industries.map((industry, index) => (
            <MotionReveal key={industry.title} delay={index * 0.06}>
              <IndustryCard title={industry.title} description={industry.description} />
            </MotionReveal>
          ))}
        </div>
      </section>

      <section id="insights" className="border-t border-white/10 bg-black/20">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Insights & resources" title="Expert guidance for better technology decisions." body="Explore practical perspectives on modernization, resilience, workplace enablement and operational transformation." />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {[
              ['Technology roadmaps', 'How organizations sequence modernization around risk, value and continuity.'],
              ['Cyber resilience', 'The operating model behind stronger risk posture and quicker response.'],
              ['Workplace optimization', 'Designing smarter systems around the people and processes they support.'],
            ].map(([title, copy]) => (
              <MotionReveal key={title} delay={['Technology roadmaps', 'Cyber resilience', 'Workplace optimization'].indexOf(title) * 0.08}>
                <Card className="min-h-[220px]">
                <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Resource</p>
                <h3 className="mt-4 font-dot-brand text-2xl text-white">{title}</h3>
                <p className="mt-4 text-white/65 leading-7">{copy}</p>
                </Card>
              </MotionReveal>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12">
        <div className="rounded-dot-xl border border-dot-green/25 bg-[linear-gradient(135deg,rgba(4,186,120,0.2),rgba(23,25,25,0.94)_42%,rgba(5,232,163,0.14))] p-8 shadow-dot-soft md:p-12">
          <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Ready to begin?</p>
              <h2 className="mt-4 font-dot-brand text-4xl text-white md:text-5xl">Talk to Dot Tech about your next technology move.</h2>
            </div>
            <Button>Request a consultation</Button>
          </div>
        </div>
      </section>
    </main>
  );
}
