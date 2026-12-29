import Link from 'next/link';

const LINKS = [
  ['/#products', 'Products'],
  ['/portfolio', 'Portfolio'],
  ['/contact', 'Contact'],
] as const;

export default function Header() {
  return (
    <header className="no-print bg-field-deep text-white">
      <div className="page flex min-h-16 items-center justify-between gap-3">
        <Link href="/" className="flex min-h-12 items-center gap-2.5" aria-label="SK Creation, home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/sk_logo.svg" alt="" width={40} height={40} className="h-10 w-10 rounded-full ring-1 ring-white/40" />
          <span className="text-lg font-bold tracking-tight max-[26rem]:sr-only">SK Creation</span>
        </Link>
        <nav aria-label="Main" className="flex text-[0.9375rem] font-medium sm:gap-2 sm:text-base">
          {LINKS.map(([href, label]) => (
            <Link key={href} href={href} className="inline-flex min-h-12 items-center rounded-full px-2.5 underline-offset-8 hover:underline sm:px-4">
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
