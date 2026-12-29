import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Marks from '@/component/Marks';
import { BOOKS } from '@/lib/portfolio';
import { PRODUCTS } from '@/lib/products';
import { createPageMetadata } from '@/lib/site-url';

export const metadata = {
  ...createPageMetadata({
    path: '/',
    title: 'SK Creation | Software for clear decisions',
    description: 'An independent studio that turns scattered information into tools people can use. Maker of Pilot My Career, Get Auction List and Avianaa.',
  }),
  title: { absolute: 'SK Creation | Software for clear decisions' },
};

export default function HomePage() {
  return (
    <>
      <section className="overflow-hidden bg-field text-white">
        <div className="page grid items-center gap-12 py-14 sm:py-20 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[1.25fr_1fr] lg:gap-20 lg:py-12">
          <div>
            <h1 className="text-balance text-[clamp(2.5rem,6.2vw,6.25rem)] font-bold leading-[1.02] tracking-[-0.035em]">Scattered information, one clear next step.</h1>
            <p className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-white/90 sm:mt-8 sm:text-xl 2xl:max-w-2xl 2xl:text-2xl">SK Creation is an independent software studio. We look for decisions that people make with too much noise and too little help, and build one good tool for each.</p>
            <div className="mt-8 flex flex-wrap gap-3 sm:mt-10">
              <Link href="#products" className="button bg-white text-field-deep hover:bg-paper-dim">See the products</Link>
              <Link href="/contact" className="button ring-1 ring-inset ring-white/70 hover:bg-white/10">Contact us</Link>
            </div>
          </div>
          <div className="mx-auto w-full max-w-md max-lg:hidden 2xl:max-w-xl"><Marks /></div>
        </div>
      </section>

      <section id="products" aria-labelledby="products-title" className="scroll-mt-4 py-14 sm:py-20 lg:py-24">
        <h2 id="products-title" className="page text-3xl font-bold tracking-tight sm:text-5xl">Products</h2>
        <ul className="mt-8 border-t border-rule sm:mt-12">
          {PRODUCTS.map((p) => (
            <li key={p.name} className="border-b border-rule">
              <a href={p.href} target="_blank" rel="noopener" className="group block transition-colors hover:bg-field hover:text-white focus-visible:-outline-offset-4">
                <span className="page grid gap-x-10 gap-y-4 py-8 sm:py-10 lg:grid-cols-[1.1fr_1fr_1fr_auto] lg:items-center">
                  <span>
                    <span className="block text-2xl font-bold tracking-tight sm:text-4xl">{p.name}</span>
                    <span className="mt-1 block text-base text-ink-soft group-hover:text-white/90">{p.host}</span>
                  </span>
                  <span className="text-lg leading-snug text-ink-soft group-hover:text-white/90"><span className="block text-[0.9375rem]">Before</span>{p.before}</span>
                  <span className="text-lg font-semibold leading-snug"><span className="block text-[0.9375rem] font-normal text-field group-hover:text-white/90">Now</span>{p.after}</span>
                  <ArrowUpRight className="h-9 w-9 text-field transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-white max-lg:hidden" strokeWidth={1.5} aria-label="opens in a new tab" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section id="books" aria-labelledby="books-title" className="scroll-mt-4 bg-field py-14 text-white sm:py-20 lg:py-24">
        <div className="page">
          <h2 id="books-title" className="text-3xl font-bold tracking-tight sm:text-5xl">Books by Dr. SK</h2>
          <ul className="mt-8 grid grid-cols-2 gap-x-5 gap-y-9 sm:mt-12 md:grid-cols-4 lg:gap-x-10">
            {BOOKS.map((b) => (
              <li key={b.title}>
                <a href={b.href} target="_blank" rel="noopener" className="group block">
                  <span className="relative block aspect-[5/8] overflow-hidden rounded-r-md shadow-[0_1rem_2rem_rgba(0,0,0,0.3)] transition-transform group-hover:-translate-y-1.5 motion-reduce:transition-none"><Image src={b.image} alt="" fill sizes="(min-width: 768px) 22vw, 45vw" className="object-cover" /></span>
                  <h3 className="mt-5 text-lg font-bold leading-tight tracking-tight sm:text-xl">{b.title}</h3>
                  <span className="mt-1.5 inline-flex items-center gap-1 font-semibold underline underline-offset-4">On Amazon<ArrowUpRight className="h-4 w-4" aria-hidden /></span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="who" className="bg-paper-dim">
        <div className="page grid gap-x-16 gap-y-8 py-14 sm:py-20 lg:grid-cols-2">
          <h2 id="who" className="text-balance text-3xl font-bold leading-tight tracking-tight sm:text-5xl">Small on purpose, built by one engineer.</h2>
          <div className="max-w-xl text-lg leading-relaxed sm:text-xl">
            <p>SK Creation was founded by Dr. SK, an AI engineer, author and former teacher. Every product is designed, built and run here.</p>
            <Link href="/portfolio" className="mt-5 inline-flex min-h-12 items-center gap-2 font-semibold text-field underline underline-offset-8 hover:text-field-deep">See the portfolio<ArrowRight className="h-5 w-5" aria-hidden /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
