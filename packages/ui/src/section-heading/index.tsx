import { MotionReveal } from '../motion-reveal';

export function SectionHeading({ eyebrow, title, body, className = '' }: { eyebrow: string; title: string; body?: string; className?: string }) {
  return (
    <MotionReveal className={`max-w-3xl ${className}`}>
      <p className="text-xs font-semibold uppercase tracking-[0.26em] text-dot-green">{eyebrow}</p>
      <h2 className="mt-3 font-dot-brand text-4xl leading-none text-white md:text-5xl"><span className="inline-block">{title}</span></h2>
      {body && <p className="mt-5 max-w-2xl text-lg leading-8 text-white/65">{body}</p>}
    </MotionReveal>
  );
}
