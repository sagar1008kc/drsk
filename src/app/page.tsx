import { ArrowUpRight } from 'lucide-react';
import BookShape from '@/component/BookShape';
import Shell from '@/component/Shell';
import { BOOK_SITE } from '@/lib/links';
import { BOOKS } from '@/lib/portfolio';
import { createPageMetadata } from '@/lib/site-url';

export const viewport = { themeColor: '#f7f8f3' };
export const metadata = {
  ...createPageMetadata({ path: '/', title: 'SK Creation | Books by Dr. SK', description: 'Four books by Dr. SK on AI engineering and security, and the portfolio of the engineer behind them.' }),
  title: { absolute: 'SK Creation | Books by Dr. SK' },
};

const caps = 'text-[0.8125rem] font-bold uppercase tracking-[0.14em] text-moss sm:text-[0.9375rem]';

/** The motto, four books and the way to the book site. */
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
                <a href={b.href} target="_blank" rel="noopener" className="book-card group flex h-full flex-col rounded-xl border border-cream-line bg-white p-3 transition-shadow hover:shadow-[0_1rem_2.5rem_-1rem_rgb(18_21_27/0.3)] sm:rounded-2xl sm:p-6 lg:p-[1.6vw]">
                  <span className="flex justify-center pb-8 pt-3 sm:pb-12 sm:pt-4"><BookShape book={b} priority sizes="(min-width: 1024px) 20vw, 40vw" /></span>
                  <h3 className="text-balance text-base font-bold leading-[1.15] [@media(min-width:22rem)]:text-[1.0625rem] tracking-[-0.03em] sm:!text-2xl">{b.title}</h3>
                  <span className="mb-4 mt-2 text-balance text-[0.9375rem] leading-snug text-moss sm:mb-6 sm:text-lg">{b.hook}</span>
                  <span className="mt-auto inline-flex min-h-11 w-full items-center justify-center gap-1 whitespace-nowrap rounded-full bg-ink px-2 [@media(min-width:22rem)]:w-fit [@media(min-width:22rem)]:gap-1.5 [@media(min-width:22rem)]:px-4 text-[0.9375rem] font-semibold text-white transition-colors group-hover:bg-rust sm:text-base">Read now<ArrowUpRight className="h-4 w-4" aria-hidden /><span className="sr-only">on Amazon</span></span>
                </a>
              </li>
            ))}
          </ul>
          {/* A line across the page with the way to the book site in its middle. */}
          <a href={BOOK_SITE} target="_blank" rel="noopener" className="group mt-7 flex min-h-12 items-center gap-3 sm:mt-11 sm:gap-6">
            <span className="h-px flex-1 bg-gradient-to-r from-transparent to-ink/50 transition-colors group-hover:to-rust" aria-hidden />
            <span className="h-2 w-2 shrink-0 rounded-full bg-rust" aria-hidden />
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-xl font-bold tracking-[-0.03em] transition-colors group-hover:text-rust sm:gap-2.5 sm:text-3xl">Read here as well<ArrowUpRight className="h-5 w-5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none sm:h-7 sm:w-7" aria-hidden /><span className="sr-only">on the book site</span></span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-rust" aria-hidden />
            <span className="h-px flex-1 bg-gradient-to-l from-transparent to-ink/50 transition-colors group-hover:to-rust" aria-hidden />
          </a>
        </div>
      </section>
    </Shell>
  );
}
