import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';
import Link from 'next/link';

const posts = [
  { slug: 'technology-strategy-and-business-model', title: 'Why technology strategy should start with the business model', category: 'Strategy', image: '/images/hero-technology.jpg' },
  { slug: 'operational-resilience', title: 'How resilience improves long-term operational confidence', category: 'Security', image: '/images/hero-infrastructure.jpg' },
  { slug: 'smarter-work-environments', title: 'Designing smarter work environments around people, not just devices', category: 'Workspace', image: '/images/interior-design-workplace.jpg' },
];

export default function InsightsPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Insights</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Perspective on strategy, security and smarter growth.</h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 md:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/insights/${post.slug}`} className="group">
              <Card className="h-full min-h-[320px] overflow-hidden p-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:border-dot-green/30">
                <img src={post.image} alt="" className="h-40 w-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="p-6"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">{post.category}</p><h2 className="mt-5 font-dot-brand text-3xl text-white">{post.title}</h2><span className="mt-6 inline-flex text-sm font-semibold text-dot-green">Read the perspective →</span></div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <SectionHeading eyebrow="Learn more" title="Clear thinking for operational and technology decisions." body="Good digital strategy helps organizations move forward with confidence instead of reacting to change after the fact." />
        </div>
      </section>
    </main>
  );
}
