import type { Metadata } from 'next';
import Link from 'next/link';
import { Button } from '@dottech/ui/button';

const posts = {
  'technology-strategy-and-business-model': ['Strategy', 'Why technology strategy should start with the business model', 'Technology creates the most value when it is tied to how an organization serves customers, makes decisions and grows. Start with the operating model, then choose the systems and capabilities that make it stronger.'],
  'operational-resilience': ['Security', 'How resilience improves long-term operational confidence', 'Resilience is built through connected infrastructure, clear ownership and practiced response. The goal is not only to prevent disruption, but to help teams recover quickly and keep moving with confidence.'],
  'smarter-work-environments': ['Workspace', 'Designing smarter work environments around people, not just devices', 'Great workplaces bring together space, technology and human behaviour. When interiors, connectivity, collaboration and security are designed together, people get an environment that supports the work instead of competing with it.'],
} as const;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = posts[(await params).slug as keyof typeof posts];
  return post ? { title: `${post[1]} | Dot Tech`, description: post[2] } : {};
}

export default async function InsightDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const post = posts[(await params).slug as keyof typeof posts];
  if (!post) return <main className="bg-dot-charcoal px-6 py-24 text-white"><h1 className="font-dot-brand text-5xl">Perspective not found.</h1></main>;
  return <main className="bg-dot-charcoal text-white"><article className="mx-auto max-w-4xl px-6 py-24 md:px-10"><Link href="/insights" className="text-sm text-dot-green">← All insights</Link><p className="mt-12 text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">{post[0]}</p><h1 className="mt-6 font-dot-brand text-5xl leading-[0.95] md:text-7xl">{post[1]}</h1><p className="mt-10 max-w-3xl text-xl leading-9 text-white/70">{post[2]}</p><div className="mt-12"><Link href="/request-a-consultation"><Button>Talk to Dot Tech</Button></Link></div></article></main>;
}