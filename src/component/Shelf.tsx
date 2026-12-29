'use client';

import { type MouseEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import BookShape from '@/component/BookShape';
import type { BOOKS } from '@/lib/portfolio';

type Item = (typeof BOOKS)[number];
const START = 1;

/** Books to swipe through. The chosen one comes forward, and the reason to read it stands below. */
export default function Shelf({ books }: { books: Item[] }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean; done?: boolean } | null>(null);
  const [now, setNow] = useState(START);

  /** On a wide screen all books stand side by side and nothing scrolls. */
  const allFit = () => !!track.current && track.current.scrollWidth <= track.current.clientWidth + 1;
  /** Turns every book by its distance from the chosen one. */
  const place = useCallback((distance: (li: HTMLElement, i: number) => number) => {
    [...(track.current?.children ?? [])].forEach((el, i) => {
      const li = el as HTMLElement;
      const near = Math.max(-1, Math.min(1, distance(li, i)));
      li.style.setProperty('--turn', `${near < 0 ? 27 - near * 13 : 27 - near * 62}deg`);
      li.style.setProperty('--size', String(1 - Math.abs(near) * 0.22));
    });
  }, []);
  const pose = useCallback(() => {
    const t = track.current;
    if (!t || allFit()) return;
    const middle = t.scrollLeft + t.clientWidth / 2;
    const from = (li: HTMLElement) => (li.offsetLeft + li.offsetWidth / 2 - middle) / li.offsetWidth;
    place(from);
    const far = [...t.children].map((li) => Math.abs(from(li as HTMLElement)));
    setNow(far.indexOf(Math.min(...far)));
  }, [place]);
  const go = useCallback((to: number, smooth = true) => {
    const t = track.current;
    const i = Math.max(0, Math.min(books.length - 1, to));
    const li = t?.children[i] as HTMLElement | undefined;
    if (!t || !li) return;
    if (allFit()) { place((_, at) => at - i); setNow(i); return; }
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - t.clientWidth / 2, behavior: smooth && !calm ? 'smooth' : 'instant' });
  }, [books.length, place]);

  const current = useRef(START);
  useEffect(() => { current.current = now; }, [now]);
  useEffect(() => {
    go(START, false);
    pose();
    const resize = () => { go(current.current, false); pose(); };
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [go, pose]);

  /** On a phone the shelf scrolls by itself. This adds the same for a mouse, and swiping where all books fit. */
  const down = (e: PointerEvent) => { if (track.current && e.button === 0 && (e.pointerType === 'mouse' || allFit())) drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }; };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    const t = track.current;
    if (!d || !t || d.done) return;
    const by = e.clientX - d.x;
    if (Math.abs(by) > 6 && !d.moved) { d.moved = true; t.style.scrollSnapType = 'none'; }
    if (d.moved) t.scrollLeft = d.left - by;
  };
  const up = (e: PointerEvent) => {
    const d = drag.current;
    const t = track.current;
    // A finger that lifts also leaves, so this runs twice.
    if (!d || !t || d.done) return;
    d.done = true;
    if (d.moved) {
      const by = d.x - e.clientX;
      const cell = t.children[0] as HTMLElement;
      const from = allFit() ? now : Math.round((d.left + t.clientWidth / 2 - cell.offsetLeft) / cell.offsetWidth - 0.5);
      go(from + (Math.round(by / cell.offsetWidth) || (Math.abs(by) > 40 ? Math.sign(by) : 0)));
      setTimeout(() => { t.style.scrollSnapType = ''; }, 500);
    }
    setTimeout(() => { drag.current = null; }, 0);
  };
  const stop = () => { drag.current = null; };
  /** A click on another book chooses it. The chosen one, and every bubble, opens Amazon. */
  const click = (e: MouseEvent, i: number) => { if (drag.current?.moved || (i !== now && !(e.target as Element).closest('.bubble'))) { e.preventDefault(); if (!drag.current?.moved) go(i); } };

  const arrow = 'grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-white transition-colors hover:border-amber hover:bg-amber hover:text-ink disabled:pointer-events-none disabled:opacity-25';
  return (
    <section aria-label="Books by Dr. SK" className="flex flex-col">
      <div className="table-room">
      <span className="table-top" aria-hidden />
      <ul ref={track} onScroll={pose} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={stop} className="shelf">
        {books.map((b, i) => (
          <li key={b.title}>
            <a href={b.href} target="_blank" rel="noopener" draggable={false} onClick={(e) => click(e, i)} onFocus={(e) => { if (e.target.matches(':focus-visible')) go(i); }} aria-label={`${b.title}, on Amazon`} className="block">
              <span className={`bubble ${i === now ? 'bubble-on' : ''}`}>Read now<ArrowUpRight className="h-4 w-4" aria-hidden /></span>
              <BookShape book={b} priority sizes="(min-width: 1024px) 22rem, 55vw" />
            </a>
          </li>
        ))}
      </ul>
      </div>
      <span className="table-edge" aria-hidden />
      <div className="relative">
      <span className="table-leg left-[3.5vw]" aria-hidden /><span className="table-leg right-[3.5vw]" aria-hidden />
      <div className="page flex items-center justify-between gap-4 pb-1 pt-6 sm:gap-8 md:px-[9vw] md:pb-4 md:pt-7">
        <button type="button" onClick={() => go(now - 1)} disabled={now === 0} aria-label="Previous book" className={`${arrow} max-sm:hidden`}><ArrowLeft className="h-5 w-5" aria-hidden /></button>
        <div className="grid w-full text-center" aria-live="polite">
          {books.map((b, i) => (
            <div key={b.title} aria-hidden={i !== now} className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${i === now ? '' : 'invisible opacity-0'}`}>
              <h2 className="text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] sm:text-3xl xl:text-4xl">{b.hook}</h2>
              <p className="mx-auto mt-3 max-w-4xl text-pretty text-base leading-relaxed text-night-soft sm:text-lg">{b.why}</p>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => go(now + 1)} disabled={now === books.length - 1} aria-label="Next book" className={`${arrow} max-sm:hidden`}><ArrowRight className="h-5 w-5" aria-hidden /></button>
      </div>
      <div className="flex justify-center sm:hidden">
        {books.map((b, i) => <button key={b.title} type="button" onClick={() => go(i)} aria-label={b.title} aria-current={i === now} className="grid h-11 w-11 place-items-center"><span className={`h-1.5 transition-all motion-reduce:transition-none ${i === now ? 'w-8 bg-amber' : 'w-4 bg-white/40'}`} /></button>)}
      </div>
      </div>
    </section>
  );
}
