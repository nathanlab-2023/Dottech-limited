'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Button } from '@dottech/ui/button';

const navItems = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/services', label: 'Services' },
  { href: '/solutions', label: 'Solutions' },
  { href: '/industries', label: 'Industries' },
  { href: '/services/interior-design', label: 'Interior design' },
  { href: '/projects', label: 'Projects' },
  { href: '/insights', label: 'Blog' },
  { href: '/resources', label: 'Resources' },
  { href: '/contact', label: 'Contact' },
];

export function MarketingHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuPanelRef = useRef<HTMLDivElement>(null);

  const closeMenu = () => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setIsOpen(false);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') closeMenu();
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (menuPanelRef.current && !menuPanelRef.current.contains(event.target as Node) && !menuButtonRef.current?.contains(event.target as Node)) closeMenu();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-dot-charcoal/75 shadow-[0_18px_70px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6 md:px-10 lg:px-12">
        <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-3 transition duration-300" aria-label="Dot Tech home">
          <div className="flex items-center justify-center rounded-[12px] border border-white/10 bg-white p-1.5 shadow-[0_10px_30px_rgba(0,0,0,0.12)] sm:p-2">
            <img
              src="/brand/dot-tech-logo-light.jpg"
              alt="Dot Tech, One Partner. Complete Solutions"
              className="h-9 w-auto max-w-[128px] origin-left object-contain transition duration-300 group-hover:drop-shadow-[0_0_18px_rgba(5,232,163,0.35)] sm:h-11 sm:max-w-[150px] lg:h-[54px] lg:max-w-[240px]"
            />
          </div>
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 rounded-full border border-white/10 bg-white/[0.035] p-1 text-sm text-white/68 shadow-inner shadow-white/[0.03] lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? 'page' : undefined}
              className={`relative rounded-full px-3 py-2 transition duration-300 hover:bg-dot-green/10 hover:text-white hover:shadow-[0_0_22px_rgba(5,232,163,0.12)] ${pathname === item.href ? 'bg-dot-green/12 text-white' : ''}`}
            >
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/request-a-consultation" className="hidden shrink-0 xl:block">
            <Button className="shadow-[0_0_28px_rgba(5,232,163,0.22)]">Request a consultation</Button>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
            className="relative grid h-11 w-11 place-items-center rounded-full border border-dot-green/40 bg-dot-green/10 text-dot-green shadow-[0_0_20px_rgba(5,232,163,0.2)] transition duration-300 hover:border-dot-green/60 hover:bg-dot-green/15 lg:hidden"
          >
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-1 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${isOpen ? 'top-1.5 rotate-45' : 'top-0 rotate-0'}`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${isOpen ? 'opacity-0' : 'opacity-100'}`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${isOpen ? 'top-1.5 -rotate-45' : 'top-2 rotate-0'}`}
              />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0, y: -12 }}
            animate={{ opacity: 1, height: 'auto', y: 0 }}
            exit={{ opacity: 0, height: 0, y: -12 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
            className="overflow-hidden lg:hidden"
          >
            <div ref={menuPanelRef} className="mx-4 mb-4 rounded-[22px] border border-dot-green/20 bg-[linear-gradient(180deg,rgba(20,23,23,0.96),rgba(11,14,14,0.98))] p-3 shadow-[0_30px_80px_rgba(0,0,0,0.4)] backdrop-blur-xl">
              <div className="mb-3 h-px w-full bg-gradient-to-r from-transparent via-dot-green/60 to-transparent" />
              <nav className="grid gap-1.5" aria-label="Mobile navigation">
                {navItems.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenu}
                    aria-current={pathname === item.href ? 'page' : undefined}
                    className={`group relative overflow-hidden rounded-[14px] px-4 py-3 text-sm font-medium text-white/75 transition-all duration-300 hover:bg-dot-green/10 hover:text-white ${pathname === item.href ? 'bg-dot-green/12 text-white' : ''}`}
                  >
                    <span className="absolute inset-y-0 left-0 w-0.5 origin-left scale-y-0 bg-dot-green transition-transform duration-300 group-hover:scale-y-100 group-hover:shadow-[0_0_16px_rgba(5,232,163,0.35)]" />
                    <span className="relative">{item.label}</span>
                  </Link>
                ))}
                <Link
                  href="/request-a-consultation"
                  onClick={closeMenu}
                  className="mt-2 rounded-[14px] bg-[linear-gradient(135deg,#05E8A3,#7AF7C9)] px-4 py-3 text-center text-sm font-semibold text-dot-charcoal shadow-[0_10px_30px_rgba(5,232,163,0.22)] transition hover:translate-y-[-1px]"
                >
                  Request a consultation
                </Link>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
