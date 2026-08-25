'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { StatusBadge } from '../../../components/status-badge';

const displayStatus = (status: string) => status.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());

const nextAction: Record<string, { to: string; label: string; reason: boolean } | null> = {
  DRAFT: { to: 'IN_REVIEW', label: 'Submit for review', reason: false },
  IN_REVIEW: { to: 'APPROVED', label: 'Approve', reason: false },
  APPROVED: { to: 'PUBLISHED', label: 'Publish', reason: false },
  PUBLISHED: { to: 'UNPUBLISHED', label: 'Unpublish', reason: true },
  CHANGES_REQUESTED: { to: 'DRAFT', label: 'Return to draft', reason: false },
  UNPUBLISHED: { to: 'ARCHIVED', label: 'Archive', reason: true },
};

export default function ContentDetailPage({ params }: { params: { id: string } }) {
  const [record, setRecord] = useState<any>(null);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [success, setSuccess] = useState('');

  const load = () => {
    setError('');
    fetch(`/api/content/${params.id}`, { cache: 'no-store' })
      .then(async (response) => { const payload = await response.json(); if (!response.ok) throw new Error(payload.error ?? 'Unable to load content.'); return payload.record; })
      .then(setRecord)
      .catch((reason) => setError(reason instanceof Error ? reason.message : 'Unable to load content.'));
  };

  useEffect(() => { load(); }, [params.id]);

  const transition = async (to: string, requiresReason = false) => {
    const reason = requiresReason ? window.prompt('Enter a reason for this change:') : undefined;
    if (requiresReason && !reason?.trim()) return;
    setBusy(true); setError(''); setSuccess('');
    try {
      const response = await fetch('/api/workflows/content/transition', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: record.id, from: record.status, to, ...(reason ? { reason: reason.trim() } : {}) }),
      });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Content transition failed.');
      setRecord(payload.record);
      setSuccess(`Content moved to ${displayStatus(payload.record.status)}.`);
    } catch (reasonValue) {
      setError(reasonValue instanceof Error ? reasonValue.message : 'Content transition failed.');
      load();
    } finally { setBusy(false); }
  };

  const requestChanges = async () => {
    const reason = window.prompt('What changes are required?');
    if (!reason?.trim()) return;
    await transition('CHANGES_REQUESTED', true);
  };

  if (error && !record) return <div className="mx-auto max-w-5xl"><Link href="/content" className="text-sm text-dot-green">← Back to content</Link><div className="mt-8 rounded-[16px] border border-amber-300/20 bg-amber-300/10 p-5 text-amber-100">{error}</div></div>;
  if (!record) return <div className="mx-auto max-w-5xl text-sm text-white/40">Loading content record...</div>;

  const status = record.status as string;
  const action = nextAction[status];

  return <div className="mx-auto max-w-6xl">
    <Link href="/content" className="text-sm text-dot-green">← Back to content</Link>
    <div className="mt-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div><p className="text-xs uppercase tracking-[0.24em] text-dot-green">Content record</p><h1 className="mt-3 font-dot-brand text-4xl text-white">{record.title}</h1><p className="mt-2 text-white/50">{record.type} · {record.slug} · v{record.version}</p></div>
      <div className="flex flex-wrap items-center gap-3"><StatusBadge status={displayStatus(status)} /><Link href={`/content/${params.id}/edit`} className="rounded-[10px] border border-white/10 px-4 py-2 text-sm text-white/70 hover:text-white">Edit</Link>{action && <button type="button" disabled={busy} onClick={() => transition(action.to, action.reason)} className="rounded-[10px] bg-dot-green px-4 py-2 text-sm font-semibold text-[#0d1010] disabled:opacity-50">{busy ? 'Working…' : action.label}</button>}{status === 'IN_REVIEW' && <button type="button" disabled={busy} onClick={requestChanges} className="rounded-[10px] border border-amber-300/30 px-4 py-2 text-sm text-amber-200 disabled:opacity-50">Request changes</button>}</div>
    </div>

    {error && <div className="mt-6 rounded-[14px] border border-amber-300/20 bg-amber-300/10 p-4 text-sm text-amber-100">{error}</div>}
    {success && <div className="mt-6 rounded-[14px] border border-dot-green/20 bg-dot-green/10 p-4 text-sm text-dot-green">{success}</div>}

    <div className="mt-8 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <section className="rounded-[18px] border border-white/10 bg-white/[0.03] p-6"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Editorial record</p><dl className="mt-6 grid gap-5 sm:grid-cols-2"><div><dt className="text-xs text-white/35">Author</dt><dd className="mt-1 text-white">{record.author?.name ?? 'Unknown author'}</dd></div><div><dt className="text-xs text-white/35">Last updated</dt><dd className="mt-1 text-white">{new Date(record.updatedAt).toLocaleString()}</dd></div><div><dt className="text-xs text-white/35">Published</dt><dd className="mt-1 text-white">{record.publishedAt ? new Date(record.publishedAt).toLocaleString() : 'Not published'}</dd></div><div><dt className="text-xs text-white/35">Version</dt><dd className="mt-1 text-white">Version {record.version}</dd></div></dl><div className="mt-8 border-t border-white/10 pt-6"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Current body</p><pre className="mt-3 max-h-80 overflow-auto whitespace-pre-wrap rounded-[12px] bg-black/20 p-4 text-xs leading-6 text-white/60">{JSON.stringify(record.body ?? {}, null, 2)}</pre></div></section>
      <section className="rounded-[18px] border border-white/10 bg-white/[0.03] p-6"><p className="text-xs uppercase tracking-[0.2em] text-dot-green">Version history</p><div className="mt-5 space-y-4">{record.versions?.length ? record.versions.map((version: any) => <div key={version.id} className="border-l border-dot-green/40 pl-4"><p className="text-sm text-white">Version {version.version}{version.version === record.version ? ' · Current' : ''}</p><p className="mt-1 text-xs text-white/35">{new Date(version.createdAt).toLocaleString()}</p></div>) : <p className="text-sm text-white/40">No saved versions yet.</p>}</div></section>
    </div>
  </div>;
}
