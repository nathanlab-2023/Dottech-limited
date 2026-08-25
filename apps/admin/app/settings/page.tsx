'use client';

import { useEffect, useMemo, useState } from 'react';

type Setting = { key: string; value: string | number | boolean; category: string; description?: string | null };

const sections = [
  { id: 'general', label: 'General', description: 'Core organization and workspace identity.' },
  { id: 'security', label: 'Security', description: 'Authentication, sessions and administrator controls.' },
  { id: 'notifications', label: 'Notifications', description: 'Delivery defaults and operational alerts.' },
  { id: 'workflow', label: 'Workflow', description: 'Ownership, review and escalation defaults.' },
];

const labels: Record<string, string> = {
  'general.organization_name': 'Organization name',
  'general.website': 'Website',
  'general.timezone': 'Default timezone',
  'general.currency': 'Default currency',
  'security.require_confirmation': 'Require confirmation for destructive actions',
  'security.audit_sensitive_changes': 'Record security-sensitive changes in audit history',
  'notifications.dashboard_failures': 'Show notification failures on the dashboard',
  'notifications.allow_retry': 'Allow administrators to retry failed notifications',
  'notifications.audit_delivery_attempts': 'Record delivery attempts in audit history',
  'workflow.default_lead_queue': 'Default lead queue',
  'workflow.content_review_sla_hours': 'Content review SLA (hours)',
  'workflow.highlight_unassigned': 'Highlight unassigned records in operational queues',
  'workflow.highlight_overdue': 'Show overdue workflow items in dashboard alerts',
};

export default function AdminSettingsPage() {
  const [active, setActive] = useState('general');
  const [settings, setSettings] = useState<Setting[]>([]);
  const [draft, setDraft] = useState<Record<string, string | number | boolean>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setLoading(true); setError(null);
    try {
      const response = await fetch('/api/settings', { cache: 'no-store' });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to load settings.');
      const items = payload.items as Setting[];
      setSettings(items);
      setDraft(Object.fromEntries(items.map((item) => [item.key, item.value])));
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Unable to load settings.'); }
    finally { setLoading(false); }
  }

  useEffect(() => { void load(); }, []);

  const visible = useMemo(() => settings.filter((item) => item.category === active), [settings, active]);
  const dirty = visible.some((item) => JSON.stringify(draft[item.key]) !== JSON.stringify(item.value));

  function setValue(key: string, value: string | number | boolean) { setDraft((current) => ({ ...current, [key]: value })); setMessage(null); }

  async function save() {
    setSaving(true); setMessage(null); setError(null);
    try {
      const updates: Record<string, string | number | boolean> = {};
      for (const item of settings) if (JSON.stringify(draft[item.key]) !== JSON.stringify(item.value)) updates[item.key] = draft[item.key];
      if (!Object.keys(updates).length) { setMessage('No changes to save.'); return; }
      const response = await fetch('/api/settings', { method: 'PATCH', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ updates }) });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error ?? 'Unable to save settings.');
      setSettings(payload.items as Setting[]);
      setDraft(Object.fromEntries((payload.items as Setting[]).map((item) => [item.key, item.value])));
      setMessage(`${Object.keys(updates).length} setting${Object.keys(updates).length === 1 ? '' : 's'} saved and audited.`);
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Unable to save settings.'); }
    finally { setSaving(false); }
  }

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="flex flex-col gap-4 border-b border-white/10 pb-7 md:flex-row md:items-end md:justify-between">
        <div><p className="text-xs font-semibold uppercase tracking-[.24em] text-dot-green">Administration</p><h1 className="mt-3 font-dot-brand text-4xl text-white">System settings</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">Persisted administrator configuration. Changes are validated server-side and written to audit history.</p></div>
        <div className="flex items-center gap-3">{message && <span className="text-xs text-dot-green">{message}</span>}{error && <span className="max-w-xs text-xs text-red-300">{error}</span>}<button disabled={saving || loading || !dirty} onClick={() => void save()} className="rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#0d1010] disabled:cursor-not-allowed disabled:opacity-40">{saving ? 'Saving…' : 'Save changes'}</button></div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[250px_1fr]">
        <nav className="admin-surface h-fit p-2" aria-label="Settings sections">
          {sections.map((section) => <button key={section.id} onClick={() => setActive(section.id)} className={`w-full rounded-[12px] px-4 py-3 text-left ${active === section.id ? 'bg-dot-green text-[#0d1010]' : 'text-white/60 hover:bg-white/[.04] hover:text-white'}`}><span className="block text-sm font-semibold">{section.label}</span><span className={`mt-1 block text-xs leading-5 ${active === section.id ? 'text-[#0d1010]/65' : 'text-white/35'}`}>{section.description}</span></button>)}
        </nav>

        <section className="admin-surface p-6 sm:p-7">
          <div className="border-b border-white/10 pb-5"><h2 className="text-xl font-semibold text-white">{sections.find((section) => section.id === active)?.label} settings</h2><p className="mt-2 text-sm text-white/45">Changes apply only to the selected configuration values.</p></div>
          {loading ? <div className="mt-6 text-sm text-white/45">Loading persisted settings…</div> : <div className="mt-6 space-y-5">{visible.map((item) => <SettingControl key={item.key} item={item} value={draft[item.key]} onChange={(value) => setValue(item.key, value)} />)}</div>}
          {active === 'security' && <div className="mt-6 rounded-[14px] border border-amber-300/15 bg-amber-300/[.05] p-4 text-sm leading-6 text-amber-100/70">Password hashing and session verification remain server-side. Plaintext passwords and secrets are never stored as system settings.</div>}
        </section>
      </div>
    </div>
  );
}

function SettingControl({ item, value, onChange }: { item: Setting; value: string | number | boolean; onChange: (value: string | number | boolean) => void }) {
  const label = labels[item.key] ?? item.key;
  if (typeof value === 'boolean') return <button type="button" onClick={() => onChange(!value)} className="flex w-full items-center justify-between gap-4 rounded-[14px] border border-white/10 bg-white/[.025] px-4 py-4 text-left hover:border-white/20"><span><span className="block text-sm text-white/80">{label}</span>{item.description && <span className="mt-1 block text-xs leading-5 text-white/35">{item.description}</span>}</span><span className={`relative h-6 w-11 shrink-0 rounded-full ${value ? 'bg-dot-green' : 'bg-white/15'}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-[#0d1010] transition ${value ? 'left-6' : 'left-1'}`} /></span></button>;
  return <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[.14em] text-white/40">{label}</span>{item.description && <span className="mb-2 block text-xs text-white/35">{item.description}</span>}<input className="admin-input" value={String(value)} type={typeof value === 'number' ? 'number' : 'text'} onChange={(event) => onChange(typeof value === 'number' ? Number(event.target.value) : event.target.value)} /></label>;
}
