'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const serviceOptions = [
  ['technology-infrastructure', 'Technology Infrastructure & Systems Integration'],
  ['software-cloud-digital', 'Software, Cloud & Digital Solutions'],
  ['artificial-intelligence-data', 'Artificial Intelligence & Data Solutions'],
  ['cybersecurity', 'Cybersecurity Solutions'],
  ['interior-design', 'Interior Design & Smart Workplace Solutions'],
  ['technical-training', 'Technical Training & Capacity Development'],
] as const;

const steps = ['Need', 'Organization', 'Objective', 'Timing', 'Review'];

type FormState = { services: string[]; organization: string; name: string; email: string; objective: string; timeframe: string; preference: string };
type Attribution = { source?: string; medium?: string; campaign?: string; content?: string; term?: string; landingPage?: string; referrer?: string; sessionKey?: string };
const initialState: FormState = { services: [], organization: '', name: '', email: '', objective: '', timeframe: '', preference: '' };
const ATTRIBUTION_KEY = 'dottech_attribution';
const SESSION_KEY = 'dottech_analytics_session';

function getAttribution(): Attribution {
  try {
    const stored = JSON.parse(window.localStorage.getItem(ATTRIBUTION_KEY) ?? 'null') as Attribution | null;
    const sessionKey = window.localStorage.getItem(SESSION_KEY) ?? undefined;
    return { ...stored, sessionKey };
  } catch { return {}; }
}

export function ConsultationForm() {
  const [step, setStep] = useState(0); const [form, setForm] = useState(initialState); const [error, setError] = useState(''); const [reference, setReference] = useState(''); const [submitting, setSubmitting] = useState(false);
  const reducedMotion = useReducedMotion();
  function updateField(field: keyof FormState, value: string) { setForm((current) => ({ ...current, [field]: value })); setError(''); }
  function toggleService(slug: string) { setForm((current) => ({ ...current, services: current.services.includes(slug) ? current.services.filter((service) => service !== slug) : [...current.services, slug] })); setError(''); }
  function validateStep() { if (step === 0 && form.services.length === 0) return 'Select at least one service area, or choose Not sure.'; if (step === 1 && (!form.organization.trim() || !form.name.trim() || !form.email.includes('@'))) return 'Enter your organization, name and a valid email address.'; if (step === 2 && form.objective.trim().length < 20) return 'Please describe the challenge or outcome in at least 20 characters.'; if (step === 3 && (!form.timeframe || !form.preference)) return 'Choose a timeframe and engagement preference.'; return ''; }
  function continueStep() { const validationError = validateStep(); if (validationError) { setError(validationError); return; } setStep((current) => Math.min(steps.length - 1, current + 1)); }
  async function submit() {
    if (submitting) return;
    setSubmitting(true); setError('');
    try {
      const attribution = getAttribution();
      const serviceInterest = form.services.map((slug) => serviceOptions.find(([optionSlug]) => optionSlug === slug)?.[1] ?? slug).join(', ');
      const response = await fetch('/api/consultations', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ name: form.name, email: form.email, organization: form.organization, serviceInterest, objective: form.objective, timing: `${form.timeframe} · ${form.preference}`, ...attribution }) });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(payload.error ?? 'We could not submit your consultation request. Please try again.');
      const consultation = payload.consultation ?? payload.record ?? payload;
      if (!consultation?.reference) throw new Error('Your request was received, but no reference was returned. Please contact Dot Tech if you need confirmation.');
      setReference(consultation.reference);
    } catch (reason) { setError(reason instanceof Error ? reason.message : 'We could not submit your consultation request. Please try again.'); } finally { setSubmitting(false); }
  }

  if (reference) return <div className="rounded-dot-xl border border-dot-green/30 bg-[linear-gradient(135deg,rgba(4,186,120,0.2),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.14))] p-8 shadow-dot-soft md:p-10" role="status"><p className="text-xs font-semibold uppercase tracking-[0.2em] text-dot-green">Consultation received</p><h2 className="mt-4 font-dot-brand text-4xl text-white">We have your request.</h2><p className="mt-4 max-w-xl text-lg leading-8 text-white/75">Your reference is <strong className="text-white">{reference}</strong>. A Dot Tech team member will review the context and follow up through the contact details provided.</p></div>;

  return <div className="rounded-dot-xl border border-dot-green/20 bg-[linear-gradient(135deg,rgba(4,186,120,0.18),rgba(23,25,25,0.92)_42%,rgba(5,232,163,0.12))] p-6 shadow-dot-soft md:p-8"><div className="mb-8 grid grid-cols-5 gap-2" aria-label="Consultation progress">{steps.map((label, index) => <div key={label} className="text-center"><div className={`mx-auto grid h-9 w-9 place-items-center rounded-full text-sm ${index <= step ? 'bg-dot-green text-dot-charcoal' : 'bg-white/10 text-white/45'}`}>{index + 1}</div><span className="mt-2 hidden text-xs text-white/50 sm:block">{label}</span></div>)}</div>
    <AnimatePresence mode="wait" initial={false}><motion.div key={step} initial={reducedMotion ? false : { opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={reducedMotion ? undefined : { opacity: 0, x: -18 }} transition={{ duration: 0.24 }}>
      {step === 0 && <fieldset><legend className="font-dot-brand text-2xl text-white">What do you need help with?</legend><p className="mt-2 text-sm text-white/60">Select all relevant areas.</p><div className="mt-5 grid gap-3 sm:grid-cols-2">{serviceOptions.map(([slug, label]) => <label key={slug} className={`flex cursor-pointer items-center gap-3 rounded-dot-md border p-4 text-sm transition ${form.services.includes(slug) ? 'border-dot-green bg-dot-green/10 text-white' : 'border-dot-green/20 bg-dot-charcoal/65 text-white/70 hover:border-dot-green/50'}`}><input type="checkbox" checked={form.services.includes(slug)} onChange={() => toggleService(slug)} className="accent-dot-green" />{label}</label>)}<label className="flex cursor-pointer items-center gap-3 rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 p-4 text-sm text-white/70 hover:border-dot-green/50"><input type="checkbox" checked={form.services.includes('not-sure')} onChange={() => toggleService('not-sure')} className="accent-dot-green" />Not sure yet</label></div></fieldset>}
      {step === 1 && <fieldset className="grid gap-4"><legend className="font-dot-brand text-2xl text-white">Tell us who you are.</legend><label className="grid gap-2 text-sm text-white/70">Organization<input value={form.organization} onChange={(event) => updateField('organization', event.target.value)} className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 px-4 py-3 text-white" /></label><label className="grid gap-2 text-sm text-white/70">Your name<input value={form.name} onChange={(event) => updateField('name', event.target.value)} className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 px-4 py-3 text-white" /></label><label className="grid gap-2 text-sm text-white/70">Work email<input type="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 px-4 py-3 text-white" /></label></fieldset>}
      {step === 2 && <fieldset className="grid gap-4"><legend className="font-dot-brand text-2xl text-white">What outcome are you working toward?</legend><label className="grid gap-2 text-sm text-white/70">Challenge or objective<textarea value={form.objective} onChange={(event) => updateField('objective', event.target.value)} className="min-h-44 rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 px-4 py-3 text-white" /></label></fieldset>}
      {step === 3 && <fieldset className="grid gap-4"><legend className="font-dot-brand text-2xl text-white">What happens next?</legend><label className="grid gap-2 text-sm text-white/70">Preferred timeframe<select value={form.timeframe} onChange={(event) => updateField('timeframe', event.target.value)} className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal px-4 py-3 text-white"><option value="">Select timeframe</option><option>Immediately</option><option>This quarter</option><option>Next quarter</option><option>Planning stage</option></select></label><label className="grid gap-2 text-sm text-white/70">Engagement preference<select value={form.preference} onChange={(event) => updateField('preference', event.target.value)} className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal px-4 py-3 text-white"><option value="">Select preference</option><option>Consultation</option><option>Assessment</option><option>Project delivery</option><option>Ongoing support</option></select></label></fieldset>}
      {step === 4 && <div><p className="font-dot-brand text-2xl text-white">Review your request.</p><dl className="mt-6 grid gap-4 text-sm"><div><dt className="text-white/45">Service areas</dt><dd className="text-white">{form.services.join(', ')}</dd></div><div><dt className="text-white/45">Organization</dt><dd className="text-white">{form.organization} · {form.name} · {form.email}</dd></div><div><dt className="text-white/45">Objective</dt><dd className="text-white/80">{form.objective}</dd></div><div><dt className="text-white/45">Timing</dt><dd className="text-white">{form.timeframe} · {form.preference}</dd></div></dl></div>}
    </motion.div></AnimatePresence>
    {error && <p className="mt-6 rounded-dot-md border border-red-400/40 bg-red-400/10 px-4 py-3 text-sm text-red-100" role="alert">{error}</p>}
    <div className="mt-8 flex justify-between gap-4"><button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} className={`rounded-dot-lg px-5 py-3 text-sm text-white/70 hover:text-white ${step === 0 ? 'invisible' : ''}`}>Back</button>{step < steps.length - 1 ? <button type="button" onClick={continueStep} className="rounded-dot-lg bg-dot-green px-5 py-3 text-sm font-semibold text-dot-charcoal">Continue</button> : <button type="button" disabled={submitting} onClick={() => void submit()} className="rounded-dot-lg bg-dot-green px-5 py-3 text-sm font-semibold text-dot-charcoal disabled:cursor-not-allowed disabled:opacity-60">{submitting ? 'Submitting…' : 'Submit consultation'}</button>}</div>
  </div>;
}
