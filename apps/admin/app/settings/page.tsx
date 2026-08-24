'use client';

import { useState } from 'react';

const sections = [
  { id: 'general', label: 'General', description: 'Core organization and workspace identity.' },
  { id: 'security', label: 'Security', description: 'Authentication, sessions and administrator controls.' },
  { id: 'notifications', label: 'Notifications', description: 'Delivery defaults and operational alerts.' },
  { id: 'workflow', label: 'Workflow', description: 'Ownership, review and escalation defaults.' },
];

export default function AdminSettingsPage() {
  const [active, setActive] = useState('general');
  const [saved, setSaved] = useState(false);

  function save() {
    setSaved(true);
    window.setTimeout(() => setSaved(false), 2500);
  }

  return (
    <div className="mx-auto max-w-[1180px]">
      <div className="flex flex-col gap-3 border-b border-white/10 pb-7 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.24em] text-dot-green">Administration</p>
          <h1 className="mt-3 font-dot-brand text-4xl text-white">System settings</h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/50">Manage the controls that shape the Dot Tech administration workspace. Changes should be reviewed and audited before production use.</p>
        </div>
        <div className="flex items-center gap-3">
          {saved && <span className="text-xs text-dot-green">Changes saved locally</span>}
          <button onClick={save} className="rounded-[12px] bg-dot-green px-5 py-3 text-sm font-semibold text-[#0d1010] shadow-[0_0_28px_rgba(5,232,163,.16)]">Save changes</button>
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[250px_1fr]">
        <nav className="admin-surface h-fit p-2" aria-label="Settings sections">
          {sections.map((section) => (
            <button key={section.id} onClick={() => setActive(section.id)} className={`w-full rounded-[12px] px-4 py-3 text-left ${active === section.id ? 'bg-dot-green text-[#0d1010]' : 'text-white/60 hover:bg-white/[.04] hover:text-white'}`}>
              <span className="block text-sm font-semibold">{section.label}</span>
              <span className={`mt-1 block text-xs leading-5 ${active === section.id ? 'text-[#0d1010]/65' : 'text-white/35'}`}>{section.description}</span>
            </button>
          ))}
        </nav>

        <section className="space-y-5">
          {active === 'general' && <Panel title="General workspace" description="Identity shown throughout the administration console.">
            <Field label="Organization name" value="Dot Tech Limited" />
            <Field label="Website" value="https://dottechlimited.com" />
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Default timezone" value="Africa/Nairobi" /><Field label="Default currency" value="KES" /></div>
          </Panel>}

          {active === 'security' && <Panel title="Security controls" description="Administrator-facing security defaults. Authentication is still enforced by the existing auth service.">
            <Toggle label="Require administrator sessions to be revoked after password change" enabled />
            <Toggle label="Record security-sensitive changes in audit history" enabled />
            <Toggle label="Require confirmation for destructive actions" enabled />
            <div className="rounded-[14px] border border-amber-300/15 bg-amber-300/[.05] p-4 text-sm leading-6 text-amber-100/70">Password hashing and session verification remain server-side. Do not store plaintext passwords in this application.</div>
          </Panel>}

          {active === 'notifications' && <Panel title="Notification controls" description="Default behavior for operational notifications and failures.">
            <Toggle label="Show notification failures on the dashboard" enabled />
            <Toggle label="Allow administrators to retry failed notifications" enabled />
            <Toggle label="Record delivery attempts in audit history" enabled />
          </Panel>}

          {active === 'workflow' && <Panel title="Workflow defaults" description="Defaults for assignment, review and escalation queues.">
            <div className="grid gap-4 sm:grid-cols-2"><Field label="Default lead queue" value="Commercial" /><Field label="Content review SLA (hours)" value="48" /></div>
            <Toggle label="Highlight unassigned records in operational queues" enabled />
            <Toggle label="Show overdue workflow items in dashboard alerts" enabled />
          </Panel>}
        </section>
      </div>
    </div>
  );
}

function Panel({ title, description, children }: { title: string; description: string; children: React.ReactNode }) {
  return <div className="admin-surface p-6 sm:p-7"><div className="border-b border-white/10 pb-5"><h2 className="text-xl font-semibold text-white">{title}</h2><p className="mt-2 text-sm text-white/45">{description}</p></div><div className="mt-6 space-y-5">{children}</div></div>;
}

function Field({ label, value }: { label: string; value: string }) {
  return <label className="block"><span className="mb-2 block text-xs font-semibold uppercase tracking-[.14em] text-white/40">{label}</span><input className="admin-input" defaultValue={value} /></label>;
}

function Toggle({ label, enabled }: { label: string; enabled: boolean }) {
  const [on, setOn] = useState(enabled);
  return <button type="button" onClick={() => setOn(!on)} className="flex w-full items-center justify-between gap-4 rounded-[14px] border border-white/10 bg-white/[.025] px-4 py-4 text-left hover:border-white/20"><span className="text-sm text-white/75">{label}</span><span className={`relative h-6 w-11 shrink-0 rounded-full ${on ? 'bg-dot-green' : 'bg-white/15'}`}><span className={`absolute top-1 h-4 w-4 rounded-full bg-[#0d1010] transition ${on ? 'left-6' : 'left-1'}`} /></span></button>;
}
