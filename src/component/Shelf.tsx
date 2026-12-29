'use client';

import { type MouseEvent, type PointerEvent, useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { BOOKS } from '@/lib/portfolio';

type Item = (typeof BOOKS)[number];
const START = 1;

/** Books to swipe through. The one in the middle faces the reader, and its reason to read it stands below. */
export default function Shelf({ books }: { books: Item[] }) {
  const track = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const [now, setNow] = useState(START);

  /** Turns every book by its distance from the middle. */
  const pose = useCallback(() => {
    const t = track.current;
    if (!t) return;
    const middle = t.scrollLeft + t.clientWidth / 2;
    let best = 0;
    let least = Infinity;
    [...t.children].forEach((el, i) => {
      const li = el as HTMLElement;
      const p = (li.offsetLeft + li.offsetWidth / 2 - middle) / li.offsetWidth;
      const near = Math.max(-1, Math.min(1, p));
      li.style.setProperty('--turn', `${-near * 34}deg`);
      li.style.setProperty('--size', String(1 - Math.abs(near) * 0.26));
      if (Math.abs(p) < least) { least = Math.abs(p); best = i; }
    });
    setNow(best);
  }, []);
  const go = useCallback((i: number, smooth = true) => {
    const t = track.current;
    const li = t?.children[Math.max(0, Math.min(books.length - 1, i))] as HTMLElement | undefined;
    if (!t || !li) return;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    t.scrollTo({ left: li.offsetLeft + li.offsetWidth / 2 - t.clientWidth / 2, behavior: smooth && !calm ? 'smooth' : 'instant' });
  }, [books.length]);

  const current = useRef(START);
  useEffect(() => { current.current = now; }, [now]);
  useEffect(() => {
    go(START, false);
    pose();
    const resize = () => { go(current.current, false); pose(); };
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, [go, pose]);

  /** Touch scrolls by itself. This adds the same for a mouse. */
  const down = (e: PointerEvent) => { if (e.pointerType === 'mouse' && e.button === 0 && track.current) drag.current = { x: e.clientX, left: track.current.scrollLeft, moved: false }; };
  const move = (e: PointerEvent) => {
    const d = drag.current;
    const t = track.current;
    if (!d || !t) return;
    const by = e.clientX - d.x;
    if (Math.abs(by) > 6 && !d.moved) { d.moved = true; t.style.scrollSnapType = 'none'; }
    if (d.moved) t.scrollLeft = d.left - by;
  };
  const up = () => {
    const d = drag.current;
    const t = track.current;
    if (!d || !t) return;
    if (d.moved) {
      const by = t.scrollLeft - d.left;
      const from = Math.round((d.left + t.clientWidth / 2 - (t.children[0] as HTMLElement).offsetLeft) / (t.children[0] as HTMLElement).offsetWidth - 0.5);
      const steps = Math.round(by / (t.children[0] as HTMLElement).offsetWidth);
      go(from + (steps || (Math.abs(by) > 40 ? Math.sign(by) : 0)));
      setTimeout(() => { t.style.scrollSnapType = ''; }, 500);
    }
    setTimeout(() => { drag.current = null; }, 0);
  };
  /** A book at the side comes to the middle first. The one in the middle opens Amazon. */
  const click = (e: MouseEvent, i: number) => { if (drag.current?.moved || i !== now) { e.preventDefault(); if (!drag.current?.moved) go(i); } };

  const arrow = 'grid h-12 w-12 shrink-0 place-items-center rounded-full border-2 border-white transition-colors hover:border-amber hover:bg-amber hover:text-ink disabled:pointer-events-none disabled:opacity-25';
  return (
    <section aria-label="Books by Dr. SK" className="flex flex-col">
      <ul ref={track} onScroll={pose} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} className="shelf">
        {books.map((b, i) => (
          <li key={b.title}>
            <a href={b.href} target="_blank" rel="noopener" draggable={false} onClick={(e) => click(e, i)} onFocus={(e) => { if (e.target.matches(':focus-visible')) go(i); }} aria-label={`${b.title}, on Amazon`} className="block">
              <span className="book-stage block">
                <span className="book block">
                  <span className="book-shadow" />
                  <span className="book-spine flex items-center justify-center font-mono text-[length:calc(var(--book)*0.05)] font-semibold uppercase" style={{ background: b.spine, color: b.onSpine }} aria-hidden>{b.title}</span>
                  <span className="book-pages" />
                  <span className="book-front bg-white"><Image src={b.image} alt="" fill priority draggable={false} sizes="(min-width: 1024px) 22rem, 55vw" className="object-cover" /></span>
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <div className="page flex items-center pt-7 justify-center gap-4 sm:gap-8">
        <button type="button" onClick={() => go(now - 1)} disabled={now === 0} aria-label="Previous book" className={`${arrow} max-sm:hidden`}><ArrowLeft className="h-5 w-5" aria-hidden /></button>
        <div className="grid w-full max-w-4xl text-center" aria-live="polite">
          {books.map((b, i) => (
            <div key={b.title} aria-hidden={i !== now} className={`col-start-1 row-start-1 transition-opacity duration-300 motion-reduce:transition-none ${i === now ? '' : 'invisible opacity-0'}`}>
              <h2 className="text-balance text-2xl font-bold leading-[1.1] tracking-[-0.025em] sm:text-4xl">{b.hook}</h2>
              <p className="mx-auto mt-3 max-w-2xl text-pretty text-base leading-relaxed text-night-soft sm:text-lg">{b.why}</p>
              <a href={b.href} target="_blank" rel="noopener" className="mt-1 inline-flex min-h-12 items-center gap-1.5 font-semibold text-amber underline underline-offset-4 hover:decoration-2">Read it on Amazon<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
            </div>
          ))}
        </div>
        <button type="button" onClick={() => go(now + 1)} disabled={now === books.length - 1} aria-label="Next book" className={`${arrow} max-sm:hidden`}><ArrowRight className="h-5 w-5" aria-hidden /></button>
      </div>
      <div className="flex justify-center sm:hidden">
        {books.map((b, i) => <button key={b.title} type="button" onClick={() => go(i)} aria-label={b.title} aria-current={i === now} className="grid h-11 w-11 place-items-center"><span className={`h-1.5 transition-all motion-reduce:transition-none ${i === now ? 'w-8 bg-amber' : 'w-4 bg-white/40'}`} /></button>)}
      </div>
    </section>
  );
}
