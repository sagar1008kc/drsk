import type { ReactNode } from 'react';
import Link from 'next/link';

const TONES = { silver: 'bg-silver text-ink', night: 'bg-night text-white' };

/** The logo, unchanged, in a circle. */
export function Logo({ className }: { className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/sk_logo.svg" alt="" width={256} height={256} className={`rounded-full ${className}`} />;
}

/** The frame of every page. The start page brings its own logo and needs no header. */
export default function Shell({ tone, header = true, children }: { tone: keyof typeof TONES; header?: boolean; children: ReactNode }) {
  return (
    <div className={`flex min-h-dvh flex-col ${TONES[tone]} print:bg-white print:text-ink`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-amber focus:p-3 focus:text-ink">Skip to content</a>
      {header ? (
        <header className="no-print page flex min-h-[4.5rem] items-center justify-between gap-4">
          <Link href="/" aria-label="SK Creation, home" className="rounded-full"><Logo className="h-12 w-12" /></Link>
          <nav aria-label="Main" className="-mr-3 flex text-lg font-medium">
            <Link href="/" className="inline-flex min-h-12 items-center px-3 underline-offset-8 hover:underline">Books</Link>
            {/* A plain link: the page listens for the change of the address and opens the section. */}
            <a href="/portfolio#contact" className="inline-flex min-h-12 items-center px-3 underline-offset-8 hover:underline">Contact</a>
          </nav>
        </header>
      ) : null}
      <main id="main" className="flex flex-1 flex-col">{children}</main>
      <footer className="no-print page py-4 text-center text-[0.875rem] opacity-80">© {new Date().getFullYear()} SK Creation</footer>
    </div>
  );
}
