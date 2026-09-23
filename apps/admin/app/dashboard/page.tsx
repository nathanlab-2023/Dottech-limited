'use client';

import Link from 'next/link';
import { useEffect, useMemo, useState } from 'react';
import { Card } from '@dottech/ui/card';

type Analytics = {
  totals: { events: number; leads: number; enquiries: number; consultations: number };
  content: Array<{ status: string; _count: { _all: number } }>;
  notifications: Array<{ status: string; _count: { _all: number } }>;
};

type KPI = { label: string; value: number; detail: string; href: string };

const number = new Intl.NumberFormat();
const KPI_SKELETONS = [0, 1, 2, 3];

export default function AdminDashboardPage() {
  const [data, setData] = useState<Analytics | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [days, setDays] = useState(30);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  async function load() {
    setLoading(true);
    setError('');
    try {
      const response = await fetch(`/api/analytics?days=${days}`, { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to load dashboard analytics.');
      setData(payload.summary);
      setLastUpdated(new Date());
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to load dashboard analytics.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { void load(); }, [days]);

  const contentReview = useMemo(() => data?.content.filter((item) => ['IN_REVIEW', 'DRAFT'].includes(item.status)).reduce((sum, item) => sum + item._count._all, 0) ?? 0, [data]);
  const failedNotifications = useMemo(() => data?.notifications.filter((item) => ['FAILED', 'ERROR'].includes(item.status)).reduce((sum, item) => sum + item._count._all, 0) ?? 0, [data]);

  const kpis: KPI[] = data ? [
    { label: 'New enquiries', value: data.totals.enquiries, detail: `Last ${days} days`, href: '/enquiries' },
    { label: 'Consultations created', value: data.totals.consultations, detail: `Last ${days} days`, href: '/consultations' },
    { label: 'Leads created', value: data.totals.leads, detail: `Last ${days} days`, href: '/leads' },
    { label: 'Review queue', value: contentReview, detail: 'Drafts and reviews', href: '/content' },
  ] : [];

  return <div className="mx-auto max-w-[1480px]">
    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
      <div><p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Operations console</p><h1 className="mt-3 font-dot-brand text-4xl leading-none text-white sm:text-5xl">Operational dashboard</h1><p className="mt-4 max-w-2xl text-base leading-7 text-white/55">Live activity and workflow signals from the Dot Tech platform.</p></div>
      <div className="flex w-full flex-col gap-2 sm:w-auto sm:items-end"><div className="flex items-center gap-2"><span className="text-xs text-white/35">Reporting period</span><div className="flex rounded-[10px] border border-white/10 bg-white/[.03] p-1" role="group" aria-label="Reporting period">{[7, 30, 90].map((option) => <button key={option} type="button" aria-pressed={days === option} onClick={() => setDays(option)} className={`rounded-[8px] px-3 py-1.5 text-xs font-semibold transition ${days === option ? 'bg-dot-green text-[#0d1010]' : 'text-white/45 hover:text-white'}`}>{option}d</button>)}</div></div><div className="flex items-center justify-end gap-3"><span className="text-xs text-white/30">{lastUpdated ? `Updated ${lastUpdated.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}` : 'Not updated yet'}</span><button type="button" onClick={() => void load()} disabled={loading} className="w-full rounded-[12px] border border-white/10 bg-white/[.04] px-5 py-3 text-sm font-semibold text-white transition hover:border-dot-green/40 hover:bg-dot-green/10 disabled:cursor-wait disabled:opacity-60 sm:w-fit">{loading ? 'Refreshing…' : 'Refresh data'}</button></div></div>
    </div>

    {error && <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100"><span>{error}</span><button type="button" onClick={() => void load()} className="font-semibold text-dot-green">Retry</button></div>}

    <section className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Key performance indicators">
      {loading ? KPI_SKELETONS.map((index) => <Card key={index} aria-hidden="true" className="animate-pulse border-white/10 bg-white/[0.035] p-5"><div className="h-3 w-28 rounded bg-white/10"/><div className="mt-6 h-10 w-20 rounded bg-white/10"/><div className="mt-3 h-3 w-24 rounded bg-white/10"/></Card>) : kpis.map((item) => <Link key={item.label} href={item.href}><Card className="group relative h-full overflow-hidden border-white/10 bg-white/[0.035] p-5 transition hover:border-dot-green/40"><p className="relative text-xs uppercase tracking-[0.16em] text-white/45">{item.label}</p><p className="relative mt-5 font-dot-brand text-4xl text-white">{number.format(item.value)}</p><p className="relative mt-2 text-sm text-dot-green">{item.detail}</p><span className="absolute bottom-5 right-5 text-white/25 transition group-hover:translate-x-1 group-hover:text-dot-green" aria-hidden="true">→</span></Card></Link>)}
    </section>

    <div className="mt-8 grid gap-8 xl:grid-cols-[1.25fr_0.75fr]">
      <section><div className="flex items-end justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Work queues</p><h2 className="mt-2 font-dot-brand text-3xl text-white">What needs attention</h2></div><Link href="/audit" className="shrink-0 text-sm text-white/45 transition hover:text-dot-green">Audit history →</Link></div><div className="mt-5 space-y-3">
        {[
          { title: 'Content awaiting review', description: 'Draft and in-review content records.', count: contentReview, href: '/content', status: 'Review' },
          { title: 'Notification failures', description: 'Failed notifications requiring investigation.', count: failedNotifications, href: '/notifications', status: failedNotifications ? 'Action required' : 'Clear' },
          { title: 'Recent platform activity', description: 'Analytics events recorded during the last 30 days.', count: data?.totals.events ?? 0, href: '/analytics', status: 'Tracked' },
        ].map((queue) => <Link key={queue.title} href={queue.href} className="group flex flex-col gap-4 rounded-[18px] border border-white/10 bg-white/[0.03] p-5 transition hover:border-dot-green/35 hover:bg-white/[0.05] sm:flex-row sm:items-center"><div className="grid h-11 w-11 shrink-0 place-items-center rounded-[14px] bg-dot-green/10 text-sm font-semibold text-dot-green">{number.format(queue.count)}</div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-3"><h3 className="font-medium text-white">{queue.title}</h3><span className="rounded-full border border-white/10 bg-white/[.04] px-2 py-1 text-[10px] uppercase tracking-[0.12em] text-white/60">{queue.status}</span></div><p className="mt-1 text-sm text-white/50">{queue.description}</p></div><span className="text-sm text-dot-green opacity-70 transition group-hover:translate-x-1">Open →</span></Link>)}
      </div></section>

      <section><p className="text-xs uppercase tracking-[0.2em] text-dot-green">System pulse</p><h2 className="mt-2 font-dot-brand text-3xl text-white">Live totals</h2><div className="mt-5 rounded-[18px] border border-white/10 bg-white/[0.03] p-5">{loading ? <div className="space-y-4 animate-pulse" aria-hidden="true">{[1,2,3,4].map((item) => <div key={item} className="h-12 rounded bg-white/[.04]"/>)}</div> : data && Object.entries(data.totals).map(([label, value], index) => <div key={label} className={`flex items-center justify-between py-4 ${index ? 'border-t border-white/10' : ''}`}><span className="text-sm capitalize text-white/50">{label}</span><span className="font-dot-brand text-2xl text-white">{number.format(value)}</span></div>)}</div></section>
    </div>

    <section className="mt-8 grid gap-4 md:grid-cols-3"><Card className="border-dot-green/20 bg-gradient-to-br from-dot-green/10 to-white/[0.02] p-5"><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Analytics events</p><p className="mt-5 text-2xl font-semibold text-white">{loading ? '—' : number.format(data?.totals.events ?? 0)}</p><p className="mt-2 text-sm leading-6 text-white/50">Recorded platform events during the selected reporting period.</p></Card><Card className="border-white/10 p-5"><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Content review</p><p className="mt-5 text-2xl font-semibold text-white">{loading ? '—' : number.format(contentReview)}</p><p className="mt-2 text-sm leading-6 text-white/50">Draft and in-review records currently requiring workflow attention.</p></Card><Card className="border-white/10 p-5"><p className="text-xs uppercase tracking-[0.18em] text-dot-green">Notifications</p><p className="mt-5 text-2xl font-semibold text-white">{loading ? '—' : number.format(failedNotifications)}</p><p className="mt-2 text-sm leading-6 text-white/50">Notifications currently reported with failed or error status.</p></Card></section>
  </div>;
}
