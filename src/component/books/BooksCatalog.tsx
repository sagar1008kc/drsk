'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus } from 'lucide-react';
import { FEATURED_BOOKS, type FeaturedBook } from '@/lib/featured-books';
import BookStageBackground, { bookStageTone } from '@/component/books/BookStageBackground';

function BookDetails({
  book,
  heading,
  hideIntro = false,
}: {
  book: FeaturedBook;
  heading: string;
  hideIntro?: boolean;
}) {
  return (
    <div className="mt-4 space-y-4 border-t border-zinc-100 pt-4 text-left">
      {!hideIntro && book.tagline ? (
        <p className="text-sm font-semibold leading-relaxed text-zinc-800">{book.tagline}</p>
      ) : null}
      {!hideIntro && heading !== book.title ? (
        <p className="text-sm leading-relaxed text-zinc-600">{book.title}</p>
      ) : null}
      {!hideIntro ? <p className="text-sm leading-relaxed text-zinc-600">{book.body}</p> : null}

      {book.topics?.length ? (
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">Go in depth</p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {book.topics.map((topic) => (
              <span
                key={topic}
                className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-semibold text-teal-800"
              >
                {topic}
              </span>
            ))}
          </div>
        </div>
      ) : null}

      {book.lifecycle?.length ? (
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
            System-design lifecycle
          </p>
          <p className="mt-2 text-sm leading-relaxed text-zinc-700">{book.lifecycle.join(' → ')}</p>
        </div>
      ) : null}

      {book.scenarios?.length ? (
        <div>
          <p className="text-[11px] font-bold uppercase tracking-widest text-zinc-400">
            5 scenario-based system designs
          </p>
          <ul className="mt-2 space-y-1.5 text-sm text-zinc-700">
            {book.scenarios.map((scenario) => (
              <li key={scenario} className="flex gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-500" />
                {scenario}
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {book.audience ? (
        <p className="text-sm leading-relaxed text-zinc-600">{book.audience}</p>
      ) : null}

      {book.pricing ? (
        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-teal-700">Ebook</p>
            <p className="mt-0.5 text-lg font-black text-zinc-900">{book.pricing.ebook}</p>
          </div>
          <div className="rounded-xl border border-zinc-200 bg-zinc-50 px-3 py-2">
            <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Paperback</p>
            <p className="mt-0.5 text-lg font-black text-zinc-900">{book.pricing.paperback}</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function BookCover({
  book,
  featured = false,
  priority = false,
}: {
  book: FeaturedBook;
  featured?: boolean;
  priority?: boolean;
}) {
  const className = 'relative isolate block aspect-[3/4] w-full overflow-hidden rounded-2xl';
  const content = (
    <>
      <BookStageBackground tone={bookStageTone(book.accent)} />
      <Image
        src={book.image}
        alt={book.alt}
        fill
        className="object-contain p-3 drop-shadow-[0_16px_28px_rgba(15,23,42,0.14)] sm:p-4"
        sizes={featured ? '(max-width: 1024px) 90vw, 380px' : '(max-width: 1024px) 50vw, 360px'}
        priority={priority}
      />
    </>
  );

  if (book.detailHref) {
    return (
      <Link href={book.detailHref} className={className} aria-label={`Explore ${book.title}`}>
        {content}
      </Link>
    );
  }

  return (
    <a href={book.href} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  );
}

function ExpandActions({
  open,
  onToggle,
  href,
  cta,
  heading,
}: {
  open: boolean;
  onToggle: () => void;
  href: string;
  cta: string;
  heading: string;
}) {
  return (
    <div className="mt-5 flex items-center gap-2">
      <button
        type="button"
        onClick={onToggle}
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-700 transition hover:border-teal-300 hover:text-teal-800"
        aria-expanded={open}
        aria-label={open ? `Hide details for ${heading}` : `Show more for ${heading}`}
      >
        {open ? <Minus className="h-4 w-4" aria-hidden /> : <Plus className="h-4 w-4" aria-hidden />}
      </button>
      <span className="mr-auto text-xs font-semibold uppercase tracking-wider text-zinc-400">
        {open ? 'Less' : 'More'}
      </span>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-[#0d9488] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700"
      >
        {cta}
      </a>
    </div>
  );
}

function HorizontalBookCard({ book }: { book: FeaturedBook }) {
  const [open, setOpen] = useState(false);
  const heading = book.shortTitle;
  const preview = book.body;

  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
      <div className="mx-auto w-full max-w-[22rem] p-4 sm:p-5">
        <BookCover book={book} />
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-zinc-900">{heading}</h3>
        {!open ? (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">{preview}</p>
        ) : (
          <BookDetails book={book} heading={heading} />
        )}
        <div className="mt-auto">
          <ExpandActions
            open={open}
            onToggle={() => setOpen((value) => !value)}
            href={book.href}
            cta={book.cta}
            heading={heading}
          />
        </div>
      </div>
    </article>
  );
}

export default function BooksCatalog() {
  const otherBooks = FEATURED_BOOKS.filter((book) => book.id !== 'fde');

  return (
    <div className="mt-10 grid gap-6 md:grid-cols-2">
      {otherBooks.map((book) => (
        <HorizontalBookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
