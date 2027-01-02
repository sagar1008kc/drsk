import type { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';
import BookShape from '@/component/BookShape';
import Shell from '@/component/Shell';
import { AMAZON, BOOK_SITE } from '@/lib/links';
import { BOOKS, LIFE_BOOKS, type Book } from '@/lib/portfolio';
import { createPageMetadata } from '@/lib/site-url';

export const viewport = { themeColor: '#f7f8f3' };
export const metadata = {
  ...createPageMetadata({ path: '/', title: 'SK Creation | Books by Dr. SK', description: 'Books by Dr. SK on AI engineering, security and emotional well-being, and the portfolio of the engineer behind them.' }),
  title: { absolute: 'SK Creation | Books by Dr. SK' },
};

const caps = 'text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-moss sm:text-[0.9375rem]';

function BookCard({ book, priority }: { book: Book; priority?: boolean }) {
  return (
    <a href={book.href} target="_blank" rel="noopener" className="book-card group flex h-full flex-col rounded-xl border border-cream-line bg-white p-3 transition-shadow hover:shadow-[0_1rem_2.5rem_-1rem_rgb(18_21_27/0.3)] sm:rounded-2xl sm:p-6 lg:p-[1.6vw]">
      <span className="flex justify-center pb-8 pt-3 sm:pb-12 sm:pt-4"><BookShape book={book} priority={priority} sizes="(min-width: 1024px) 20vw, 40vw" /></span>
      <h3 className="text-balance text-base font-bold leading-[1.15] [@media(min-width:22rem)]:text-[1.0625rem] tracking-[-0.03em] sm:!text-2xl">{book.title}</h3>
      <span className="mb-4 mt-2 text-balance text-[0.9375rem] leading-snug text-moss sm:mb-6 sm:text-lg">{book.hook}</span>
      <span className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-1 whitespace-nowrap rounded-full bg-ink px-2 [@media(min-width:22rem)]:w-fit [@media(min-width:22rem)]:gap-1.5 [@media(min-width:22rem)]:px-4 text-[0.9375rem] font-semibold text-white transition-colors group-hover:bg-rust sm:text-base">Read now<ArrowUpRight className="h-4 w-4" aria-hidden /><span className="sr-only">on Amazon</span></span>
    </a>
  );
}

/** A line across the page with a button in its middle. */
function LineButton({ href, note, children }: { href: string; note: string; children: ReactNode }) {
  return (
    <div className="mt-8 flex items-center gap-3 sm:mt-12 sm:gap-6">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ink/50" aria-hidden />
      <a href={href} target="_blank" rel="noopener" className="button group whitespace-nowrap rounded-full bg-rust text-white hover:bg-ink sm:min-h-14 sm:px-8 sm:text-xl">{children}<ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none" aria-hidden /><span className="sr-only">{note}</span></a>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ink/50" aria-hidden />
    </div>
  );
}

/** The motto, the four tech books with the way to the book site, and the books on everyday life. */
export default function HomePage() {
  return (
    <Shell page="home">
      <section className="page flex flex-col items-center pb-11 pt-12 text-center sm:pb-16 sm:pt-20">
        <p className={`flex items-center gap-2.5 ${caps}`}><span className="h-2 w-2 rounded-full bg-rust" aria-hidden />A space for curious minds</p>
        <h1 className="mt-3 whitespace-nowrap text-[clamp(2rem,10.4vw,6.5rem)] font-bold leading-[1.05] tracking-[-0.055em]">Learn. Build. <span className="text-rust">Share.</span></h1>
        <p className="mt-4 max-w-[21rem] text-balance text-base leading-relaxed text-moss sm:mt-5 sm:max-w-2xl sm:text-xl">AI is moving fast. Let’s explore what’s next, one book and one project at a time.</p>
      </section>

      <section aria-labelledby="books" className="page pb-14 sm:pb-20">
        <div className="border-t border-cream-line pt-7 sm:pt-10">
          <p className={caps}>The reading room</p>
          <h2 id="books" className="mt-1.5 text-3xl font-bold tracking-[-0.045em] sm:text-5xl">Books to explore<span className="text-rust">.</span></h2>
          <ul className="mt-5 grid grid-cols-2 gap-2.5 [--book:min(23vw,11rem)] sm:mt-8 sm:gap-5 lg:grid-cols-4 lg:[--book:min(12.5vw,36svh)]">
            {[BOOKS[2], BOOKS[0], BOOKS[1], BOOKS[3]].map((b) => (
              <li key={b.title}>
                <BookCard book={b} priority />
              </li>
            ))}
          </ul>
          <LineButton href={BOOK_SITE} note="on the book site">Read here as well</LineButton>
        </div>
      </section>

      <section aria-labelledby="life-books" className="page pb-14 sm:pb-20">
        <div className="border-t border-cream-line pt-7 sm:pt-10">
          <p className={caps}>Beyond tech</p>
          <h2 id="life-books" className="mt-1.5 text-3xl font-bold tracking-[-0.045em] sm:text-5xl">Books for everyday life<span className="text-rust">.</span></h2>
          {/* Three books: below the large size the last one takes the full width. */}
          <ul className="mt-5 grid grid-cols-2 gap-2.5 [--book:min(23vw,11rem)] sm:mt-8 sm:gap-5 lg:grid-cols-3 lg:[--book:min(12.5vw,36svh)]">
            {LIFE_BOOKS.map((b) => (
              <li key={b.title} className="max-lg:last:col-span-2">
                <BookCard book={b} />
              </li>
            ))}
          </ul>
          <LineButton href={AMAZON[0]} note="on Amazon">All books by Dr. SK</LineButton>
        </div>
      </section>
    </Shell>
  );
}
