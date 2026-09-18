'use client';

import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { Suspense, useState } from 'react';

const contentTypes = ['PAGE', 'ARTICLE', 'CASE_STUDY', 'SERVICE', 'INDUSTRY', 'NEWS', 'TESTIMONIAL'] as const;
const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

function NewContentPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const requestedType = searchParams.get('type')?.toUpperCase() ?? '';
  const initialType = (contentTypes.includes(requestedType as (typeof contentTypes)[number]) ? requestedType : 'PAGE') as string;
  const [form, setForm] = useState({ type: initialType, title: '', slug: '', body: '', personName: '', jobTitle: '', organization: '', quote: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const testimonial = form.type === 'TESTIMONIAL';
  const catalogue = form.type === 'SERVICE' || form.type === 'INDUSTRY';

  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const body = testimonial ? { personName: form.personName, jobTitle: form.jobTitle, organization: form.organization, quote: form.quote, consentConfirmed: true } : { markdown: form.body };
      const response = await fetch('/api/content', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type: form.type, title: form.title || (testimonial ? `${form.personName} — ${form.organization}` : ''), slug: form.slug || slugify(form.title || `${form.personName}-${form.organization}`), body }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to create content.');
      router.push(catalogue ? `/${form.type === 'SERVICE' ? 'services' : 'industries'}` : `/content/${payload.record.id}`);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to create content.'); }
    finally { setBusy(false); }
  };

  const backHref = form.type === 'TESTIMONIAL' ? '/testimonials' : form.type === 'SERVICE' ? '/services' : form.type === 'INDUSTRY' ? '/industries' : '/content';
  return <div className="mx-auto max-w-5xl">
    <Link href={backHref} className="text-sm text-dot-green">← Back</Link>
    <div className="mt-6"><p className="text-xs uppercase tracking-[0.28em] text-dot-green">{testimonial ? 'Client voice' : catalogue ? 'Website catalogue' : 'Content operations'}</p><h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">{testimonial ? 'Add testimonial' : catalogue ? `Add ${form.type === 'SERVICE' ? 'service' : 'industry'}` : 'Create content'}</h1><p className="mt-3 max-w-2xl text-base leading-7 text-white/55">{testimonial ? 'Capture an approved client voice. New testimonials start as drafts and follow the editorial review workflow.' : catalogue ? 'Create a versioned catalogue record. New records start as Draft and must pass the editorial workflow before publication.' : 'Create a versioned editorial record. New records start as Draft and can then enter the review workflow.'}</p></div>
    {error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}
    <form onSubmit={submit} className="mt-8 space-y-6"><section className="rounded-[18px] border border-white/10 bg-white/[.03] p-6 sm:p-8"><div className="grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Content type</span><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="admin-input">{contentTypes.map((type) => <option key={type}>{type}</option>)}</select></label><label className="block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Slug</span><input value={form.slug} onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })} placeholder={slugify(form.title || `${form.personName}-${form.organization}`) || 'content-slug'} className="admin-input" /></label></div>{testimonial ? <><div className="mt-5 grid gap-5 sm:grid-cols-2"><label className="block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Client name</span><input required value={form.personName} onChange={(e) => setForm({ ...form, personName: e.target.value })} className="admin-input" /></label><label className="block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Job title</span><input value={form.jobTitle} onChange={(e) => setForm({ ...form, jobTitle: e.target.value })} className="admin-input" /></label></div><label className="mt-5 block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Organization</span><input required value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} className="admin-input" /></label><label className="mt-5 block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Quote</span><textarea required value={form.quote} onChange={(e) => setForm({ ...form, quote: e.target.value })} rows={8} placeholder="Paste the approved client testimonial…" className="admin-input resize-y leading-7" /></label><label className="mt-5 flex items-start gap-3 rounded-[12px] border border-white/10 bg-black/10 p-4 text-sm text-white/65"><input type="checkbox" required className="mt-1" /> I confirm this testimonial has client approval/consent for publication.</label></> : <><label className="mt-5 block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Title</span><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.slug || slugify(e.target.value) })} className="admin-input text-lg" /></label><label className="mt-5 block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Body</span><textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={16} placeholder={catalogue ? 'Describe the service or industry focus, capabilities, outcomes, and related context…' : 'Write the editorial body or structured content payload…'} className="admin-input resize-y leading-7" /></label></>}</section><div className="flex flex-wrap justify-end gap-3"><Link href={backHref} className="rounded-[12px] border border-white/10 px-5 py-3 text-sm text-white/60 hover:text-white">Cancel</Link><button disabled={busy} className="rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#0d1010] disabled:opacity-50">{busy ? 'Creating…' : 'Create draft'}</button></div></form>
  </div>; 
}

export default function NewContentPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-5xl py-12 text-white/60">Loading…</div>}>
      <NewContentPageContent />
    </Suspense>
  );
}
