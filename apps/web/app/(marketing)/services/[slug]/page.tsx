import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import { getPublishedServiceBySlug } from '@/lib/catalogue';

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = await getPublishedServiceBySlug(slug);
  if (!service) return {};
  const canonical = `https://dottechlimited.com/services/${service.slug}`;
  return {
    title: `${service.title} solutions for businesses in Kenya`,
    description: service.summary,
    keywords: [
      `${service.title} Kenya`,
      `${service.shortTitle} solutions Kenya`,
      'technology services Kenya',
      'business technology partner Kenya',
    ],
    alternates: { canonical },
    openGraph: {
      title: `${service.title} solutions for businesses in Kenya`,
      description: service.summary,
      type: 'website',
      url: canonical,
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} solutions for businesses in Kenya`,
      description: service.summary,
    },
  };
}

const interiorImages = [
  { src: '/images/interior-design-workplace.jpg', alt: 'Collaborative interior designed for a modern workplace', label: 'Workplace experience' },
  { src: '/images/interior-design-office.jpg', alt: 'Office interior and workspace planning', label: 'Office interiors' },
];

const serviceHeroImages: Record<string, { src: string; alt: string }> = {
  'technology-infrastructure': {
    src: '/images/hero-infrastructure.jpg',
    alt: 'Modern enterprise infrastructure and network systems',
  },
  'software-cloud-digital': {
    src: '/images/hero-technology.jpg',
    alt: 'Business technology equipment supporting software and cloud solutions',
  },
};

const interiorSteps = [
  ['01', 'Understand', 'Map how your people, clients and technology use the space today.'],
  ['02', 'Design', 'Shape the layout, finishes, furniture and infrastructure around the work.'],
  ['03', 'Deliver', 'Coordinate fit-out, connectivity, security and workplace readiness as one team.'],
];

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = await getPublishedServiceBySlug(slug);
  if (!service) notFound();
  const isInterior = service.slug === 'interior-design';
  const heroImage = serviceHeroImages[service.slug];
  const serviceSchema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    description: service.summary,
    provider: {
      '@type': 'Organization',
      name: 'Dot Tech',
      url: 'https://www.dottech.co.ke',
    },
    areaServed: 'Kenya',
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceSpecification: {
        '@type': 'UnitPriceSpecification',
        priceCurrency: 'KES',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <main className="bg-dot-charcoal text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_78%_18%,rgba(5,232,163,0.16),transparent_38%)]" />
        <div className={`relative mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-24 lg:px-12 ${heroImage ? 'grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]' : ''}`}>
          <div className="min-w-0">
            <Link href="/services" className="text-sm text-dot-green">← All services</Link>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Service {service.number}</p>
            <h1 className="mt-5 max-w-4xl font-dot-brand text-5xl leading-[0.95] md:text-7xl">{service.title}</h1>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-white/65">{service.description}</p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/request-a-consultation"><Button>Request a consultation</Button></Link>
              {isInterior && <a href="https://wa.me/254784928788" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-dot-sm border border-dot-green/40 px-5 py-3 text-sm font-semibold text-dot-green transition hover:bg-dot-green/10">WhatsApp 0784 928 788</a>}
            </div>
          </div>
          {heroImage && (
            <figure className="relative aspect-[4/3] overflow-hidden rounded-dot-xl border border-white/10 bg-black/20">
              <img src={heroImage.src} alt={heroImage.alt} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-dot-charcoal/55 via-transparent to-transparent" />
            </figure>
          )}
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="What we deliver" title="Capabilities designed to work together." body={service.summary} /><div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{service.capabilities.map((capability) => <Card key={capability} className="min-h-[100px]"><p className="text-sm font-medium leading-6 text-white/80">{capability}</p></Card>)}</div></section>
      {isInterior && <><section className="border-y border-white/10 bg-white/[0.015]"><div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="Interior Design × Technology" title="A workplace story told through space, people and infrastructure." body="Use the supplied interior references as a starting point for a coordinated environment: beautiful enough for people, practical enough for operations, and ready for the technology underneath it." /><div className="mt-12 grid gap-5 md:grid-cols-12">{interiorImages.map((image, index) => <figure key={image.src} className={`group overflow-hidden rounded-dot-xl border border-dot-green/20 bg-dot-ink ${index === 0 ? 'md:col-span-7' : 'md:col-span-5'}`}><img src={image.src} alt={image.alt} className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index === 0 ? 'h-[360px]' : 'h-[260px]'}`} /><figcaption className="border-t border-white/10 px-5 py-4 text-sm font-semibold text-white/75">{image.label}</figcaption></figure>)}</div></div></section><section className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="Our approach" title="From first sketch to a ready-to-work environment." body="Every stage connects design decisions to the way your organization actually operates." /><div className="mt-12 grid gap-5 md:grid-cols-3">{interiorSteps.map(([number, title, body]) => <Card key={number} className="min-h-[220px]"><p className="text-sm font-semibold text-dot-green">{number}</p><h2 className="mt-6 font-dot-brand text-3xl">{title}</h2><p className="mt-4 leading-7 text-white/60">{body}</p></Card>)}</div></section></>}
      <section className="border-y border-white/10 bg-white/[0.015]"><div className="mx-auto max-w-7xl px-6 py-24 md:px-10 lg:px-12"><SectionHeading eyebrow="Industries" title="Where this capability creates value." body="Explore the industry contexts where this service can be combined with other Dot Tech disciplines." /><div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">{service.industries.map((industry) => <Link key={industry.slug} href={`/industries/${industry.slug}`}><Card className="h-full min-h-[180px] hover:border-dot-green/30"><p className="font-dot-brand text-2xl text-white">{industry.title}</p><p className="mt-3 text-sm leading-7 text-white/65">{industry.summary}</p><span className="mt-5 inline-flex text-sm font-semibold text-dot-green">Explore industry →</span></Card></Link>)}</div></div></section>
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-24 md:px-10 lg:px-12"><div className="rounded-dot-xl border border-dot-green/25 bg-dot-green/5 p-8 md:p-12"><p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Start a conversation</p><h2 className="mt-4 max-w-3xl font-dot-brand text-4xl md:text-5xl">Build the right {service.shortTitle.toLowerCase()} strategy for your organization.</h2><div className="mt-8"><Link href="/request-a-consultation"><Button>Request a consultation</Button></Link></div></div></section>
      </main>
    </>
  );
}
