import type { ReactNode } from 'react';
import Link from 'next/link';
import { MarketingHeader } from './marketing-header';
import { AnalyticsTracker } from '@/components/analytics-tracker';

const socialLinks = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/dottech_ke',
    icon: (
      <path d="M7 6h3.4l2.3 3.2L15.6 6H18l-4.1 4.6L18.3 17h-3.4l-2.6-3.7L9 17H6.6l4.5-5.1L7 6Zm2.2 1.2 6.3 8.6h.8L10 7.2h-.8Z" />
    ),
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/254784928788',
    icon: (
      <path d="M12 5.8a6.2 6.2 0 0 0-5.3 9.5L6 18l2.8-.7A6.2 6.2 0 1 0 12 5.8Zm0 1.3a4.9 4.9 0 0 1 4.1 7.5 4.9 4.9 0 0 1-6.9 1.5l-.3-.2-1.2.3.3-1.2-.2-.3A4.9 4.9 0 0 1 12 7.1Zm-2.1 2.6c-.1 0-.4.1-.5.3-.2.2-.6.6-.6 1.4s.6 1.6.7 1.7c.1.1 1.2 1.9 2.9 2.5 1.4.6 1.7.4 2 .4.3 0 1-.4 1.1-.8.2-.4.2-.7.1-.8l-.4-.2-1.1-.5c-.2-.1-.3-.1-.5.1l-.6.7c-.1.1-.2.2-.4.1-.2-.1-.8-.3-1.5-.9-.6-.5-.9-1.1-1-1.3-.1-.2 0-.3.1-.4l.3-.4c.1-.1.1-.2.2-.4.1-.1 0-.3 0-.4l-.5-1.1c-.1-.3-.2-.3-.3-.3Z" />
    ),
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/dottech_ke',
    icon: (
      <path d="M13.4 7.9H15V5.2c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 4v2.2H6.4v3h2.5V21h3.1v-6.7h2.5l.4-3H12V9.4c0-.9.2-1.5 1.4-1.5Z" />
    ),
  },
  {
    label: 'TikTok',
    href: 'https://www.tiktok.com/@dottech_ke',
    icon: (
      <path d="M19.4 8.2a2.4 2.4 0 0 0-1.7-1.7C16.2 6.1 12 6.1 12 6.1s-4.2 0-5.7.4a2.4 2.4 0 0 0-1.7 1.7 25 25 0 0 0 0 7.6 2.4 2.4 0 0 0 1.7 1.7c1.5.4 5.7.4 5.7.4s4.2 0 5.7-.4a2.4 2.4 0 0 0 1.7-1.7 25 25 0 0 0 0-7.6ZM10.5 14.5v-5l4.3 2.5-4.3 2.5Z" />
    ),
  },
];

export default function MarketingLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-dot-charcoal text-white">
      <AnalyticsTracker />
      <MarketingHeader />

      <main>{children}</main>

      <footer className="relative overflow-hidden border-t border-white/10 bg-[radial-gradient(circle_at_15%_0%,rgba(5,232,163,0.14),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.035),rgba(0,0,0,0.22))]">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-dot-green/50 to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-[1.35fr_0.8fr_1fr] md:px-10 lg:px-12">
          <div>
            <div className="inline-flex items-center justify-center rounded-[16px] border border-white/10 bg-white p-3 shadow-[0_20px_60px_rgba(0,0,0,0.20)]">
              <img src="/brand/dot-tech-logo-light.jpg" alt="Dot Tech, One Partner. Complete Solutions" className="h-20 w-auto max-w-[270px] object-contain object-left transition duration-300 hover:drop-shadow-[0_0_18px_rgba(5,232,163,0.3)] sm:h-24" />
            </div>
            <p className="mt-5 max-w-md text-base leading-7 text-white/68">One Partner. Complete Solutions. We build resilient organizations through smart technology, secure operations and confident digital growth.</p>
            <div className="mt-7 flex flex-wrap gap-3 text-sm text-white/75">
              <span className="rounded-full border border-dot-green/30 bg-dot-green/10 px-3 py-1.5 shadow-[0_0_18px_rgba(5,232,163,0.08)]">Infrastructure</span>
              <span className="rounded-full border border-dot-green/30 bg-dot-green/10 px-3 py-1.5 shadow-[0_0_18px_rgba(5,232,163,0.08)]">Cybersecurity</span>
              <span className="rounded-full border border-dot-green/30 bg-dot-green/10 px-3 py-1.5 shadow-[0_0_18px_rgba(5,232,163,0.08)]">AI & Data</span>
            </div>
            <div className="mt-8 flex gap-3" aria-label="Social media links">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={`Dot Tech on ${social.label}`} className="group grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] text-white/70 transition duration-300 hover:-translate-y-1 hover:border-dot-green/50 hover:bg-dot-green/12 hover:text-dot-green hover:shadow-[0_0_24px_rgba(5,232,163,0.18)]">
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current transition duration-300 group-hover:scale-110">{social.icon}</svg>
                </a>
              ))}
            </div>
            <a href="https://wa.me/254784928788" target="_blank" rel="noreferrer" className="mt-8 inline-flex items-center gap-3 rounded-dot-md border border-dot-green/35 bg-dot-green/10 px-4 py-3 text-sm font-semibold text-dot-green transition hover:-translate-y-0.5 hover:bg-dot-green/15">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-dot-green text-xs text-dot-charcoal" aria-hidden="true">W</span>
              WhatsApp Dot Tech · 0784 928 788
            </a>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Quick links</p>
            <ul className="mt-5 space-y-3 text-white/70">
              <li><Link href="/about" className="transition hover:text-white">About Dot Tech</Link></li>
              <li><Link href="/services" className="transition hover:text-white">Services</Link></li>
              <li><Link href="/solutions" className="transition hover:text-white">Solutions</Link></li>
              <li><Link href="/industries" className="transition hover:text-white">Industries</Link></li>
              <li><Link href="/projects" className="transition hover:text-white">Projects</Link></li>
              <li><Link href="/insights" className="transition hover:text-white">Blog</Link></li>
              <li><Link href="/services/interior-design" className="transition hover:text-white">Interior design</Link></li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">Contact</p>
            <ul className="mt-5 space-y-3 text-white/70">
              <li><Link href="/contact" className="transition hover:text-white">Contact</Link></li>
              <li><Link href="/request-a-consultation" className="transition hover:text-white">Consultation</Link></li>
              <li><Link href="/resources" className="transition hover:text-white">Resources</Link></li>
              <li><span className="text-white/45">Email:</span> <a href="mailto:info@dottechlimited.com" className="transition hover:text-white">info@dottechlimited.com</a></li>
              <li><span className="text-white/45">Mobile:</span> <a href="tel:+254795553002" className="transition hover:text-white">0795 553 002</a> / <a href="tel:+254784928788" className="transition hover:text-white">0784 928 788</a></li>
              <li className="max-w-xs leading-6"><span className="text-white/45">Location:</span> AACC, Waiyaki Way, 4th Floor, Nairobi</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-3 border-t border-white/10 px-6 py-5 text-xs text-white/45 md:flex-row md:items-center md:justify-between md:px-10 lg:px-12"><span>&copy; {new Date().getFullYear()} Dot Tech · Designed by NEX101</span><div className="flex gap-4"><Link href="/privacy" className="transition hover:text-white">Privacy</Link><Link href="/accessibility" className="transition hover:text-white">Accessibility</Link></div></div>
      </footer>
    </div>
  );
}
