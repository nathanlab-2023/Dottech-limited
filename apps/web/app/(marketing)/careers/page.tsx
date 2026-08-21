import { Button } from '@dottech/ui/button';
import { Card } from '@dottech/ui/card';
import { SectionHeading } from '@dottech/ui/section-heading';

const roles = [
  {
    title: 'Senior Solutions Consultant',
    summary: 'Guide digital transformation initiatives, advise leaders and translate business goals into practical technology programs.',
  },
  {
    title: 'Infrastructure Engineer',
    summary: 'Design resilient and secure technology foundations across networking, systems and connected environments.',
  },
  {
    title: 'Cybersecurity Analyst',
    summary: 'Support ongoing risk posture, monitoring and governance in complex operational environments.',
  },
  {
    title: 'Technical Trainer',
    summary: 'Build capability and confidence across business, technical and leadership teams through targeted learning programs.',
  },
];

export default function CareersPage() {
  return (
    <main className="bg-dot-charcoal text-white">
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-dot-green">Careers</p>
          <h1 className="mt-6 font-dot-brand text-5xl leading-none text-white md:text-6xl">Join a team that helps organizations make meaningful technology progress.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">We’re building a team of people who are strategic, practical and energized by solving real business challenges with technology.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20 md:px-10 lg:px-12">
        <SectionHeading
          eyebrow="Why join us"
          title="Work where problem-solving, impact and collaboration matter."
          body="At Dot Tech, we value thoughtful execution, strong partnerships and the ability to create change that lasts beyond a single project."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {roles.map((role) => (
            <Card key={role.title} className="min-h-[220px]">
              <p className="text-xs uppercase tracking-[0.2em] text-dot-green">Role</p>
              <h2 className="mt-5 font-dot-brand text-3xl text-white">{role.title}</h2>
              <p className="mt-4 text-white/70 leading-7">{role.summary}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-white/[0.015]">
        <div className="mx-auto max-w-7xl px-6 py-20 md:px-10 lg:px-12">
          <div className="rounded-dot-xl border border-dot-green/20 bg-gradient-to-r from-dot-green/10 via-white/[0.03] to-transparent p-8 md:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Open to conversations</p>
                <h2 className="mt-4 font-dot-brand text-4xl text-white md:text-5xl">Bring your expertise, curiosity and practical mindset.</h2>
              </div>
              <Button>Get in touch</Button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
