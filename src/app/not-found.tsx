import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <div className="page py-20 sm:py-28">
      <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">This page doesn’t exist</h1>
      <p className="mt-4 max-w-xl text-lg leading-relaxed text-ink-soft">The site was rebuilt, and some older pages are gone. If you’re looking for something, write to us.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/" className="button bg-field text-white hover:bg-field-deep">Go to the start page</Link>
        <Link href="/contact" className="button ring-1 ring-inset ring-ink hover:bg-paper-dim">Contact us</Link>
      </div>
    </div>
  );
}
