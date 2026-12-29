import Link from 'next/link';
import Shelf from '@/component/Shelf';
import Shell, { Logo } from '@/component/Shell';
import { BOOKS } from '@/lib/portfolio';
import { createPageMetadata } from '@/lib/site-url';

export const viewport = { themeColor: '#ccd3da' };
export const metadata = {
  ...createPageMetadata({ path: '/', title: 'SK Creation | Books by Dr. SK', description: 'Four books by Dr. SK on AI engineering and security, and the portfolio of the engineer behind them.' }),
  title: { absolute: 'SK Creation | Books by Dr. SK' },
};

/** The logo, the way to the portfolio, and four books. */
export default function HomePage() {
  return (
    <Shell tone="silver" header={false}>
      <div className="flex flex-1 flex-col justify-center overflow-hidden pt-6">
        <div className="flex flex-col items-center">
          <h1><Logo className="h-28 w-28 lg:h-[clamp(6rem,14svh,11rem)] lg:w-[clamp(6rem,14svh,11rem)]" /><span className="sr-only">SK Creation, books by Dr. SK</span></h1>
          <Link href="/portfolio" className="button mt-4 bg-ink text-white hover:bg-amber hover:text-ink">Portfolio</Link>
        </div>
        <Shelf books={[BOOKS[2], BOOKS[0], BOOKS[1], BOOKS[3]]} />
      </div>
    </Shell>
  );
}
