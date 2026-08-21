'use client';
import { useState } from 'react';
import { Button } from '../button';
import { Input } from '../form';

export function ConsultationWizard() {
  const [step, setStep] = useState(0);
  const labels = ['Organization', 'Industry', 'Requirements', 'Timing', 'Review'];
  return (
    <div className="rounded-dot-xl border border-white/10 bg-white/[.03] p-6 md:p-8">
      <div className="mb-8 flex items-center gap-2">
        {labels.map((x, i) => (
          <div key={x} className="flex flex-1 items-center gap-2">
            <div className={`grid h-9 w-9 place-items-center rounded-full text-sm ${i <= step ? 'bg-dot-green text-dot-charcoal' : 'bg-white/10 text-white/40'}`}>{i + 1}</div>
            <span className="hidden text-xs text-white/50 md:block">{x}</span>
          </div>
        ))}
      </div>
      {step === 0 && (
        <div className="grid gap-4">
          <Input label="Organization" placeholder="Organization name" />
          <Input label="Contact email" placeholder="you@company.com" type="email" />
        </div>
      )}
      {step === 1 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {['Government', 'Corporate', 'Financial', 'Education', 'Healthcare', 'Manufacturing'].map((x) => (
            <button key={x} className="rounded-dot-md border border-white/10 p-4 text-left hover:border-dot-teal/60">
              {x}
            </button>
          ))}
        </div>
      )}
      {step === 2 && (
        <textarea className="min-h-40 w-full rounded-dot-md border border-white/10 bg-white/[.04] p-4 outline-none focus:border-dot-green/60" placeholder="Tell us what you want to achieve..." />
      )}
      {step === 3 && (
        <div className="grid gap-3">
          <Input label="Preferred timeframe" placeholder="e.g. next quarter" />
          <Input label="Engagement preference" placeholder="Consultation / assessment / project" />
        </div>
      )}
      {step === 4 && (
        <div className="space-y-4 text-white/65">
          <p>Your structured consultation will be submitted securely.</p>
          <p>Service context will carry through to the internal workflow.</p>
        </div>
      )}
      <div className="mt-8 flex justify-between">
        <Button variant="ghost" className={step === 0 ? 'invisible' : ''} onClick={() => setStep(Math.max(0, step - 1))}>
          Back
        </Button>
        <Button onClick={() => setStep(Math.min(labels.length - 1, step + 1))}>{step === labels.length - 1 ? 'Submit Consultation' : 'Continue'}</Button>
      </div>
    </div>
  );
}
