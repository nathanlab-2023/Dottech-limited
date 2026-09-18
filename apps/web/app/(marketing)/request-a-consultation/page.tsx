import { Card } from '@dottech/ui/card';
import { ConsultationForm } from './consultation-form';
import { getPublishedServices } from '@/lib/catalogue';

export const dynamic = 'force-dynamic';

export default async function RequestConsultationPage() {
  const services = await getPublishedServices();
  const serviceOptions = services.map((service) => ({ slug: service.slug, label: service.title }));

  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Request a consultation</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Let’s talk about the change you want to make.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">Share a little about your organization and where you need support. We’ll help identify the right service pathway and next step.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <Card className="min-h-[260px]">
            <p className="text-xs uppercase tracking-[0.2em] text-dot-green">What we can help with</p>
            <ul className="mt-6 space-y-4 text-white/70">
              <li>• Infrastructure modernization</li>
              <li>• Cybersecurity and compliance</li>
              <li>• Digital transformation</li>
              <li>• Interior design and smart workplace integration</li>
              <li>• AI and data capability</li>
            </ul>
          </Card>

          <ConsultationForm serviceOptions={serviceOptions} />
        </div>
      </section>
    </main>
  );
}
