'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

export default function NewContentPage() {
  const router = useRouter();
  const [form, setForm] = useState({ type: 'PAGE', title: '', slug: '', body: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: React.FormEvent) => {
    event.preventDefault(); setBusy(true); setError('');
    try {
      const response = await fetch('/api/content', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ type: form.type, title: form.title, slug: form.slug || slugify(form.title), body: { markdown: form.body } }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to create content.');
      router.push(`/content/${payload.record.id}`);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'Unable to create content.'); }
    finally { setBusy(false); }
  };

  return <div className="mx-auto max-w-5xl">
    <Link href="/content" className="text-sm text-dot-green">← Back to content</Link>
    <div className="mt-6"><p className="text-xs uppercase tracking-[0.28em] text-dot-green">Content operations</p><h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">Create content</h1><p className="mt-3 max-w-2xl text-base leading-7 text-white/55">Create a versioned editorial record. New records start as Draft and can then enter the review workflow.</p></div>
    {error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}
    <form onSubmit={submit} className="mt-8 space-y-6">
      <section className="rounded-[18px] border border-white/10 bg-white/[.03] p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <label className="block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Content type</span><select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="admin-input"><option>PAGE</option><option>ARTICLE</option><option>CASE_STUDY</option><option>SERVICE</option><option>NEWS</option></select></label>
          <label className="block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Slug</span><input value={form.slug} onChange={(e) => setForm({ ...form, slug: slugify(e.target.value) })} placeholder={slugify(form.title) || 'content-slug'} className="admin-input" /></label>
        </div>
        <label className="mt-5 block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Title</span><input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value, slug: form.slug || slugify(e.target.value) })} className="admin-input text-lg" /></label>
        <label className="mt-5 block"><span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Body</span><textarea value={form.body} onChange={(e) => setForm({ ...form, body: e.target.value })} rows={16} placeholder="Write the editorial body or structured content payload…" className="admin-input resize-y leading-7" /></label>
      </section>
      <div className="flex flex-wrap justify-end gap-3"><Link href="/content" className="rounded-[12px] border border-white/10 px-5 py-3 text-sm text-white/60 hover:text-white">Cancel</Link><button disabled={busy} className="rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#0d1010] disabled:opacity-50">{busy ? 'Creating…' : 'Create draft'}</button></div>
    </form>
  </div>;
}
