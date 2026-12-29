import type { ReactNode } from 'react';
import Link from 'next/link';

/** The logo, unchanged, in a circle. */
export function Logo({ className }: { className: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/sk_logo.svg" alt="" width={256} height={256} className={`rounded-full ${className}`} />;
}

/** The frame of both pages. The main page is light and has the logo in its middle, the portfolio is dark and has it in the corner. */
export default function Shell({ page, children }: { page: 'home' | 'portfolio' | 'missing'; children: ReactNode }) {
  const dark = page === 'portfolio';
  const item = 'relative inline-flex min-h-12 items-center px-3 hover:underline underline-offset-8';
  return (
    <div className={`flex min-h-dvh flex-col ${dark ? 'bg-night text-white' : 'bg-cream text-ink'} print:bg-white print:text-ink`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-amber focus:p-3 focus:text-ink">Skip to content</a>
      <header className={`no-print page flex items-center justify-between gap-4 ${dark ? 'min-h-[4.5rem]' : 'min-h-16 border-b border-cream-line'}`}>
        <Link href="/" aria-label="SK Creation, home" className={dark ? 'rounded-full' : 'inline-flex min-h-12 items-center text-lg font-bold tracking-tight'}>{dark ? <Logo className="h-12 w-12" /> : 'SK Creation'}</Link>
        <nav aria-label="Main" className="-mr-3 flex text-base font-medium sm:text-lg">
          <Link href="/" aria-current={page === 'home' ? 'page' : undefined} className={`${item} aria-[current]:font-semibold aria-[current]:no-underline`}>Home{page === 'home' ? <span className="absolute inset-x-3 -bottom-2 h-[3px] bg-rust" aria-hidden /> : null}</Link>
          {/* Contact is a plain link: the page listens for the change of the address and opens the section. */}
          {dark ? <a href="/portfolio#contact" className={item}>Contact</a> : <Link href="/portfolio" className={item}>Portfolio</Link>}
        </nav>
      </header>
      <main id="main" className="flex flex-1 flex-col">{children}</main>
      <footer className={`no-print page py-4 text-center text-[0.875rem] ${dark ? 'opacity-80' : 'border-t border-cream-line text-moss'}`}>© {new Date().getFullYear()} SK Creation</footer>
    </div>
  );
}
