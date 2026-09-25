import Link from 'next/link';
import { Button } from '@dottech/ui/button';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-dot-charcoal px-6 py-20 text-white">
      <div className="max-w-xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-dot-green">404</p>
        <h1 className="mt-5 font-dot-brand text-4xl text-white md:text-6xl">Page not found</h1>
        <p className="mt-5 text-base leading-7 text-white/70">
          The page you’re looking for may have moved, been removed, or never existed. We can help you get back to the right place.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/">
            <Button>Back to home</Button>
          </Link>
          <Link href="/contact">
            <Button variant="secondary">Contact us</Button>
          </Link>
        </div>
      </div>
    </main>
  );
}
