import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import type { BOOKS } from '@/lib/portfolio';

/** One book on a shelf, with its label on the edge of the board. Leads to its page on Amazon. */
export default function Book({ book, turn }: { book: (typeof BOOKS)[number]; turn?: string }) {
  return (
    <a href={book.href} target="_blank" rel="noopener" className="group flex flex-col items-center text-center focus-visible:outline-offset-8">
      <span className="book-stage block">
        <span className="book block" style={{ '--turn': turn } as React.CSSProperties}>
          <span className="book-shadow" />
          <span className="book-spine flex items-center justify-center font-mono text-[length:calc(var(--book)*0.05)] font-semibold uppercase" style={{ background: book.spine, color: book.onSpine }} aria-hidden>{book.title}</span>
          <span className="book-pages" />
          <span className="book-front bg-white"><Image src={book.image} alt="" fill sizes="(min-width: 1024px) 18rem, 45vw" className="object-cover" /></span>
        </span>
      </span>
      <span className="block w-full border-t-[5px] border-ink px-2 pt-3">
        <span className="block text-balance text-base font-bold leading-tight sm:text-lg">{book.title}</span>
        <span className="mt-1 inline-flex items-center gap-1 text-[0.9375rem] font-medium underline underline-offset-4 group-hover:decoration-2">Amazon<ArrowUpRight className="h-4 w-4" aria-hidden /></span>
      </span>
    </a>
  );
}
