import Link from 'next/link';
import { Card } from '@dottech/ui/card';

const kpis = [
  { label: 'New enquiries', value: '18', detail: '4 need attention', href: '/enquiries', tone: 'green' },
  { label: 'Open consultations', value: '07', detail: '2 unassigned', href: '/consultations', tone: 'teal' },
  { label: 'Qualified leads', value: '24', detail: '+12% this month', href: '/leads', tone: 'green' },
  { label: 'Review queue', value: '09', detail: '3 waiting > 48h', href: '/content', tone: 'amber' },
];

const queues = [
  { title: 'Unassigned enquiries', description: 'New business requests waiting for an owner.', count: '06', action: 'Open queue', href: '/enquiries', status: 'Needs attention' },
  { title: 'Content awaiting review', description: 'Drafts ready for accuracy, SEO and accessibility checks.', count: '09', action: 'Review content', href: '/content', status: 'Review' },
  { title: 'Notification failures', description: 'Messages that need investigation or a safe retry.', count: '02', action: 'Investigate', href: '/notifications', status: 'Action required' },
];

const activity = [
  ['Enquiry #ENQ-1048', 'Assigned to Commercial team', '8 min ago'],
  ['Service capability draft', 'Moved to In Review', '24 min ago'],
  ['Project milestone', 'Kijani rollout updated to 68%', '1 hr ago'],
  ['User access', 'New Content Manager invitation issued', '2 hrs ago'],
];

export default function AdminDashboardPage() {
  return <div className="mx-auto max-w-[1480px]">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Tuesday, 19 August 2026</p><h1 className="mt-3 font-dot-brand text-4xl leading-none text-white sm:text-5xl">Good morning, Administrator.</h1><p className="mt-4 max-w-2xl text-base leading-7 text-white/55">Here is the operational pulse across content, commercial activity and delivery.</p></div><button type="button" className="w-fit rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#111313] shadow-[0_0_28px_rgba(5,232,163,0.2)] transition hover:-translate-y-0.5">Create new record</button></div>

    <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key performance indicators">{kpis.map((kpi) => <Link key={kpi.label} href={kpi.href}><Card className="group relative overflow-hidden border-white/10 bg-white/[0.035] p-5 transition hover:border-dot-green/40"><div className={`absolute right-0 top-0 h-24 w-24 rounded-full blur-3xl ${kpi.tone === 'amber' ? 'bg-amber-400/15' : 'bg-dot-green/15'}`} /><p className="relative text-xs uppercase tracking-[0.16em] text-white/45">{kpi.label}</p><p className="relative mt-5 font-dot-brand text-4xl text-white">{kpi.value}</p><p className="relative mt-2 text-sm text-dot-green">{kpi.detail}</p><span className="absolute bottom-5 right-5 text-white/25 transition group-hover:translate-x-1 group-hover:text-dot-green">→</span></Card></Link>)}</section>

    <div className="mt-8 grid gap-8 xl:grid-cols-[1.25fr_0.75fr]"><section><div className="flex items-end justify-between"><div><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Work queues</p><h2 className="mt-2 font-dot-brand text-3xl text-white">What needs your attention</h2></div><Link href="/leads" className="text-sm text-white/45 transition hover:text-dot-green">View all activity →</Link></div><div className="mt-5 space-y-3">{queues.map((queue) => <Link key={queue.title} href={queue.href} className="group flex flex-col gap-4 rounded-[18px] border border-white/10 bg-white/[0.03] p-5 transition hover:border-dot-green/35 hover:bg-white/[0.05] sm:flex-row sm:items-center"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-dot-green/10 text-sm font-semibold text-dot-green">{queue.count}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-3"><h3 className="font-medium text-white">{queue.title}</h3><span className="rounded-full border border-amber-300/20 bg-amber-300/10 px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-amber-200">{queue.status}</span></div><p className="mt-1 text-sm text-white/50">{queue.description}</p></div><span className="text-sm text-dot-green opacity-70 transition group-hover:translate-x-1">{queue.action} →</span></Link>)}</div></section>

    <section><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Recent activity</p><h2 className="mt-2 font-dot-brand text-3xl text-white">System pulse</h2><div className="mt-5 rounded-[18px] border border-white/10 bg-white/[0.03] p-5">{activity.map(([title, detail, time], index) => <div key={title} className={`flex gap-3 py-4 ${index ? 'border-t border-white/10' : ''}`}><span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-dot-green shadow-dot-glow" /><div><p className="text-sm font-medium text-white">{title}</p><p className="mt-1 text-sm text-white/50">{detail}</p><p className="mt-2 text-xs text-white/30">{time}</p></div></div>)}</div></section></div>

    <section className="mt-8 grid gap-4 md:grid-cols-3"><Card className="border-dot-green/20 bg-gradient-to-br from-dot-green/10 to-white/[0.02] p-5"><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Content health</p><p className="mt-5 text-2xl font-semibold text-white">92%</p><p className="mt-2 text-sm leading-6 text-white/50">Published records have approved metadata and accessible media.</p></Card><Card className="border-white/10 p-5"><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Pipeline velocity</p><p className="mt-5 text-2xl font-semibold text-white">4.8 days</p><p className="mt-2 text-sm leading-6 text-white/50">Average time from enquiry to qualified commercial action.</p></Card><Card className="border-white/10 p-5"><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Delivery</p><p className="mt-5 text-2xl font-semibold text-white">68%</p><p className="mt-2 text-sm leading-6 text-white/50">Active project milestones are on track this reporting period.</p></Card></section>
  </div>;
}
