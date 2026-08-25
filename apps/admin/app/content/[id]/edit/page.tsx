'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';

const slugify = (value: string) => value.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');

type ContentForm = {
  type: string;
  title: string;
  slug: string;
  body: string;
};

export default function EditContentPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;
  const [form, setForm] = useState<ContentForm>({ type: 'PAGE', title: '', slug: '', body: '' });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetch(`/api/content/${id}`, { cache: 'no-store' })
      .then(async (response) => {
        const payload = await response.json();
        if (!response.ok) throw new Error(payload.error ?? 'Unable to load content.');
        return payload.record;
      })
      .then((record) => {
        if (!active) return;
        const body = record.body?.markdown ?? JSON.stringify(record.body ?? {}, null, 2);
        setForm({ type: record.type ?? 'PAGE', title: record.title ?? '', slug: record.slug ?? '', body });
      })
      .catch((reason) => {
        if (active) setError(reason instanceof Error ? reason.message : 'Unable to load content.');
      })
      .finally(() => active && setLoading(false));

    return () => { active = false; };
  }, [id]);

  const update = (key: keyof ContentForm, value: string) => {
    setSuccess('');
    setForm((current) => ({ ...current, [key]: value }));
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const response = await fetch(`/api/content/${id}`, {
        method: 'PUT',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          type: form.type,
          title: form.title.trim(),
          slug: form.slug || slugify(form.title),
          body: { markdown: form.body },
        }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to save content.');
      setSuccess(`Saved as version ${payload.record?.version ?? 'new'}.`);
      setForm((current) => ({ ...current, slug: payload.record?.slug ?? current.slug }));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Unable to save content.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="mx-auto max-w-5xl text-sm text-white/40">Loading content editor...</div>;
  if (error && !form.title) return <div className="mx-auto max-w-5xl"><Link href={`/content/${id}`} className="text-sm text-dot-green">← Back to content</Link><div className="mt-8 rounded-[16px] border border-amber-300/20 bg-amber-300/10 p-5 text-amber-100">{error}</div></div>;

  return (
    <div className="mx-auto max-w-5xl">
      <Link href={`/content/${id}`} className="text-sm text-dot-green">← Back to content</Link>
      <div className="mt-6">
        <p className="text-xs uppercase tracking-[0.28em] text-dot-green">Content operations</p>
        <h1 className="mt-3 font-dot-brand text-4xl text-white sm:text-5xl">Edit content</h1>
        <p className="mt-3 max-w-2xl text-base leading-7 text-white/55">Update the editorial record and save a new version. Publishing remains controlled by the content workflow.</p>
      </div>

      {error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 px-4 py-3 text-sm text-amber-100">{error}</div>}
      {success && <div className="mt-6 rounded-[14px] border border-dot-green/20 bg-dot-green/10 px-4 py-3 text-sm text-dot-green">{success}</div>}

      <form onSubmit={submit} className="mt-8 space-y-6">
        <section className="rounded-[18px] border border-white/10 bg-white/[.03] p-6 sm:p-8">
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Content type</span>
              <select value={form.type} onChange={(event) => update('type', event.target.value)} className="admin-input">
                <option>PAGE</option><option>ARTICLE</option><option>CASE_STUDY</option><option>SERVICE</option><option>NEWS</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Slug</span>
              <input value={form.slug} onChange={(event) => update('slug', slugify(event.target.value))} className="admin-input" />
            </label>
          </div>
          <label className="mt-5 block">
            <span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Title</span>
            <input required value={form.title} onChange={(event) => update('title', event.target.value)} className="admin-input text-lg" />
          </label>
          <label className="mt-5 block">
            <span className="mb-2 block text-xs uppercase tracking-[.14em] text-white/40">Body</span>
            <textarea value={form.body} onChange={(event) => update('body', event.target.value)} rows={18} className="admin-input resize-y leading-7" />
          </label>
        </section>
        <div className="flex flex-wrap justify-end gap-3">
          <Link href={`/content/${id}`} className="rounded-[12px] border border-white/10 px-5 py-3 text-sm text-white/60 hover:text-white">Cancel</Link>
          <button disabled={saving} className="rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#0d1010] disabled:opacity-50">{saving ? 'Saving…' : 'Save new version'}</button>
        </div>
      </form>
    </div>
  );
}
