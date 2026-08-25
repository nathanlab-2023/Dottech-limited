'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

export function LoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState('admin@dottechlimited.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setBusy(true);
    setError('');
    try {
      const response = await fetch('/api/auth/login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, password }) });
      const result = await response.json() as { error?: string };
      if (!response.ok) throw new Error(result.error ?? 'Unable to sign in.');
      router.replace('/dashboard');
      router.refresh();
    } catch (submissionError) {
      setError(submissionError instanceof Error ? submissionError.message : 'Unable to sign in.');
    } finally {
      setBusy(false);
    }
  }

  return <main className="admin-grid flex min-h-screen items-center justify-center bg-[#111313] px-5 py-10 text-white"><div className="w-full max-w-md"><div className="mb-8 text-center"><div className="mx-auto flex w-fit items-center gap-3"><span className="grid h-16 w-16 place-items-center rounded-2xl border border-dot-green/20 bg-dot-green/[.07]"><img src="/brand/dot-tech-mark.svg" alt="Dot Tech" className="h-10 w-10" /></span><span className="font-dot-brand text-3xl text-white">Dot Tech</span></div><p className="mt-6 text-xs uppercase tracking-[0.28em] text-dot-green">Operations console</p><h1 className="mt-3 font-dot-brand text-4xl">Welcome back</h1><p className="mt-3 text-sm leading-6 text-white/50">Sign in to manage the connected Dot Tech system.</p></div><form onSubmit={submit} className="rounded-[22px] border border-white/10 bg-[#171919]/90 p-6 shadow-[0_30px_100px_rgba(0,0,0,0.35)] sm:p-8"><label className="grid gap-2 text-sm text-white/70">Work email<input required type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="h-12 rounded-[12px] border border-white/10 bg-white/[0.04] px-4 text-white outline-none focus:border-dot-green/60" /></label><label className="mt-5 grid gap-2 text-sm text-white/70">Password<input required type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="h-12 rounded-[12px] border border-white/10 bg-white/[0.04] px-4 text-white outline-none focus:border-dot-green/60" /></label>{error && <p role="alert" className="mt-4 rounded-[12px] border border-amber-300/20 bg-amber-300/10 px-3 py-2 text-sm text-amber-100">{error}</p>}<button disabled={busy} type="submit" className="mt-6 h-12 w-full rounded-[12px] bg-dot-green font-semibold text-[#111313] transition hover:-translate-y-0.5 disabled:cursor-wait disabled:opacity-60">{busy ? 'Checking access...' : 'Sign in'}</button></form><p className="mt-6 text-center text-xs text-white/30">Authorized Dot Tech staff only.</p></div></main>;
}
