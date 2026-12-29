import type { ReactNode } from 'react';
import Link from 'next/link';

/** The frame of both pages. The main page is light, the portfolio is dark. */
export default function Shell({ page, children }: { page: 'home' | 'portfolio' | 'missing'; children: ReactNode }) {
  const dark = page === 'portfolio';
  const item = 'relative inline-flex min-h-12 items-center px-3 hover:underline underline-offset-8';
  return (
    <div className={`flex min-h-dvh flex-col ${dark ? 'bg-night text-white' : 'bg-cream text-ink'} print:bg-white print:text-ink`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-amber focus:p-3 focus:text-ink">Skip to content</a>
      <header className={`no-print page flex items-center justify-between gap-4 min-h-[4.5rem] ${dark ? '' : 'border-b border-cream-line'}`}>
        <Link href="/" aria-label="SK Creation, home" className="rounded-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sk_logo.svg" alt="" width={256} height={256} className="h-12 w-12 rounded-full" />
        </Link>
        <nav aria-label="Main" className="-mr-3 flex text-base font-medium sm:text-lg">
          <Link href="/" aria-current={page === 'home' ? 'page' : undefined} className={`${item} aria-[current]:font-semibold aria-[current]:no-underline`}>Home{page === 'home' ? <span className="absolute inset-x-3 -bottom-3 h-[3px] bg-rust" aria-hidden /> : null}</Link>
          {/* Contact is a plain link: the page listens for the change of the address and opens the section. */}
          {dark ? <a href="/portfolio#contact" className={item}>Contact</a> : <Link href="/portfolio" className={item}>Portfolio</Link>}
        </nav>
      </header>
      <main id="main" className="flex flex-1 flex-col">{children}</main>
      <footer className={`no-print page py-4 text-center text-[0.875rem] ${dark ? 'opacity-80' : 'border-t border-cream-line text-moss'}`}>© {new Date().getFullYear()} SK Creation</footer>
    </div>
  );
}
