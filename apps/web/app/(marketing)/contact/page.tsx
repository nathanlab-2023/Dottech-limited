import Link from 'next/link';
import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';

export default function ContactPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(23,25,25,0.94)_0%,rgba(23,25,25,0.8)_40%,rgba(23,25,25,0.3)_100%),url('/images/immersive-technology.jpg')] bg-cover bg-center" />
        <div className="relative mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Contact</p>
            <h1 className="reveal-up mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Start the conversation about your next technology decision.</h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-white/70">Tell us what your organization is solving for, and we will connect you with the right technology, operational, and transformation specialists.</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="min-h-[300px] p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Direct contact</p>
            <div className="mt-6 space-y-5">
              <div className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">Email</p>
                <a href="mailto:info@dottechlimited.com" className="mt-2 block text-lg font-medium text-white transition hover:text-dot-green">info@dottechlimited.com</a>
              </div>
              <div className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">Phone</p>
                <div className="mt-2 space-y-2 text-lg text-white">
                  <a href="tel:+254795553002" className="block transition hover:text-dot-green">0795 553 002</a>
                  <a href="tel:+254784928788" className="block transition hover:text-dot-green">0784 928 788</a>
                </div>
              </div>
              <div className="rounded-dot-md border border-dot-green/20 bg-dot-charcoal/65 p-4">
                <p className="text-sm uppercase tracking-[0.18em] text-white/45">Office hours</p>
                <p className="mt-2 text-lg text-white">Monday-Friday | 08:00-17:00</p>
              </div>
            </div>
          </Card>

          <Card className="min-h-[300px] p-7">
            <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Request a consultation</p>
            <div className="mt-6 grid gap-5">
              <h2 className="font-dot-brand text-4xl leading-tight text-white">One focused form. Better context. Faster response.</h2>
              <p className="max-w-xl text-base leading-7 text-white/68">Use the guided consultation request so our team receives your service area, organization details, goals and timing in one clean flow.</p>
              <div className="rounded-dot-md border border-dot-green/25 bg-dot-charcoal/65 p-5 text-sm leading-6 text-white/75">
                The consultation form takes a few steps and helps us route your request to the right Dot Tech specialist.
              </div>
              <Link href="/request-a-consultation" className="inline-flex w-fit">
                <Button>Start consultation request</Button>
              </Link>
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
}
