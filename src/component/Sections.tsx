'use client';

import { type ReactNode, useEffect, useRef } from 'react';

/** Keeps the start of a section in view while it, and the one closing above it, change their height. */
function follow(details: HTMLDetailsElement, opens: boolean) {
  const end = Date.now() + 600;
  const step = () => {
    const top = details.getBoundingClientRect().top;
    if (opens ? Math.abs(top) > 1 : top < 0) window.scrollBy({ top, behavior: 'instant' });
    if (Date.now() < end) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Opens the section named in the address, keeps the address up to date, and opens everything for printing. The sections themselves work without it. */
export default function Sections({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const all = () => [...(root.current?.querySelectorAll('details') ?? [])];
    const fromAddress = () => {
      const target = all().find((d) => d.id && `#${d.id}` === window.location.hash);
      if (target) { target.open = true; follow(target, true); }
    };
    let opened: HTMLDetailsElement | undefined;
    const before = () => { opened = all().find((d) => d.open); for (const d of all()) { d.removeAttribute('name'); d.open = true; } };
    const after = () => { for (const d of all()) { d.open = d === opened; d.setAttribute('name', 'portfolio'); } };
    fromAddress();
    window.addEventListener('hashchange', fromAddress);
    window.addEventListener('beforeprint', before);
    window.addEventListener('afterprint', after);
    return () => {
      window.removeEventListener('hashchange', fromAddress);
      window.removeEventListener('beforeprint', before);
      window.removeEventListener('afterprint', after);
    };
  }, []);
  const click = (e: React.MouseEvent) => {
    const details = (e.target as HTMLElement).closest('summary')?.parentElement as HTMLDetailsElement | null;
    if (!details) return;
    const opens = !details.open;
    window.history.replaceState(null, '', opens ? `#${details.id}` : window.location.pathname);
    follow(details, opens);
  };
  return <div ref={root} onClick={click}>{children}</div>;
}
