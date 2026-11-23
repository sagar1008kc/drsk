import type { Metadata } from 'next';
import BooksCatalog from '@/component/books/BooksCatalog';
import FdeBookHero from '@/component/books/FdeBookHero';
import { createPageMetadata } from '@/lib/site-url';

export const metadata: Metadata = createPageMetadata({
  path: '/books',
  title: 'Books',
  description: 'Books by Dr. SK — AI Forward Deployed Engineering, AI career titles, and wellness collections.',
});

export default function BooksPage() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <FdeBookHero />
      <section className="mx-auto max-w-6xl px-4 py-14">
        <h2 className="text-center text-3xl font-bold tracking-tight md:text-4xl">More books</h2>
        <BooksCatalog />
      </section>
    </main>
  );
}
