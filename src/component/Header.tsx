import Link from 'next/link';

const LINKS = [
  ['/#products', 'Products'],
  ['/portfolio', 'Portfolio'],
  ['/contact', 'Contact'],
] as const;

// On phones the logo leads to the home page, which starts with the products, so that link is left out.
export default function Header() {
  return (
    <header className="no-print bg-field-deep text-white">
      <div className="page flex min-h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-h-12 items-center gap-2.5 [@media(max-width:22rem)]:gap-1.5" aria-label="SK Creation, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sk_logo.svg" alt="" width={40} height={40} className="h-10 w-10 rounded-full ring-1 ring-white/40" />
          <span className="text-lg whitespace-nowrap font-bold tracking-tight [@media(max-width:22rem)]:text-[0.9375rem]">SK Creation</span>
        </Link>
        <nav aria-label="Main" className="flex text-[0.9375rem] font-medium sm:gap-2 sm:text-base">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className={`min-h-12 items-center rounded-full px-2 underline-offset-8 last:-mr-2 hover:underline sm:px-4 sm:last:-mr-4 ${label === 'Products' ? 'hidden sm:inline-flex' : 'inline-flex'}`}>
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
