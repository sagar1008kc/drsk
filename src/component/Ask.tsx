'use client';

import { type FormEvent, type KeyboardEvent, useRef, useState } from 'react';
import Link from 'next/link';
import { CornerDownLeft } from 'lucide-react';
import { type Answer, ask, ENTRIES, isJobDescription, SECTIONS, type SectionId } from '@/lib/ask';

const TRY = ['Azure', 'agents', 'security'];

/** The prompt. It looks things up on this page, in the browser. Nothing is sent. */
export default function Ask() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<{ answer: Answer; asked: string; n: number } | null>(null);
  const box = useRef<HTMLTextAreaElement>(null);

  const mark = (terms: string[]) => { for (const el of document.querySelectorAll<HTMLElement>('[data-term]')) el.toggleAttribute('data-hit', terms.includes(el.dataset.term ?? '')); };
  const open = (id: SectionId) => {
    if (window.location.hash === `#${id}`) window.dispatchEvent(new HashChangeEvent('hashchange'));
    else window.location.hash = id;
  };
  const run = (input: string) => {
    const answer = ask(input);
    if (!answer) return box.current?.focus();
    mark('groups' in answer ? answer.groups.flatMap((g) => g.titles) : []);
    setResult((r) => ({ answer, asked: isJobDescription(input) ? 'job description' : input.trim(), n: (r?.n ?? 0) + 1 }));
    if (answer.kind === 'open' && answer.target === 'print') setTimeout(() => window.print(), 300);
    else if (answer.kind === 'open' && answer.target !== 'contact') open(answer.target as SectionId);
  };
  const submit = (e: FormEvent) => { e.preventDefault(); run(text); };
  const key = (e: KeyboardEvent) => { if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); run(text); } };
  const a = result?.answer;

  return (
    <div className="no-print border border-night-line bg-night-up/90">
      <form onSubmit={submit}>
        <label htmlFor="ask" className="block px-4 pt-4 font-mono text-[0.875rem] text-night-soft sm:px-6 sm:pt-5">Ask about a skill, or paste a job description</label>
        <div className="flex items-start gap-3 px-4 pb-4 pt-2 sm:px-6 sm:pb-5">
          <span className="pt-2.5 font-mono text-lg font-bold text-amber sm:text-xl" aria-hidden>›</span>
          <textarea ref={box} id="ask" rows={1} maxLength={20000} value={text} onChange={(e) => setText(e.target.value)} onKeyDown={key} spellCheck={false} placeholder="Kubernetes" className={`min-w-0 flex-1 resize-none bg-transparent py-2.5 font-mono text-base leading-relaxed text-white caret-amber outline-none placeholder:text-[#7f8996] sm:text-lg ${text.length > 60 ? 'h-36' : 'h-12'}`} />
          <button type="submit" className="button min-h-12 shrink-0 bg-amber px-4 text-ink hover:bg-white sm:px-6">Ask<CornerDownLeft className="h-4 w-4" aria-hidden /></button>
        </div>
      </form>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-night-line px-4 py-2 font-mono text-[0.875rem] sm:px-6">
        <span className="mr-1 text-night-soft">Try</span>
        {TRY.map((t) => <button key={t} type="button" onClick={() => { setText(t); run(t); }} className="min-h-11 px-2.5 text-amber underline underline-offset-4 hover:bg-amber hover:text-ink">{t}</button>)}
      </div>
      <div role="status">
        {a && result ? (
          <div key={result.n} className="trace border-t border-night-line px-4 py-5 font-mono text-[0.875rem] leading-relaxed sm:px-6 sm:text-[0.9375rem]">
            <p className="text-night-soft" style={{ '--i': 0 } as React.CSSProperties}>Read {ENTRIES.length} entries in {Object.keys(SECTIONS).length} sections, in your browser. Nothing was sent.</p>
            {a.kind === 'open' ? (
              <p style={{ '--i': 1 } as React.CSSProperties}>{a.target === 'contact' ? <Link href="/contact" className="font-semibold text-amber underline underline-offset-4">Write to Dr. SK</Link> : a.target === 'print' ? 'Opening the print window. Choose “Save as PDF” there.' : `${SECTIONS[a.target]} is open below.`}</p>
            ) : a.kind === 'none' ? (
              <p style={{ '--i': 1 } as React.CSSProperties}>No match for <strong className="[overflow-wrap:anywhere]">{a.words}</strong> on this page. <Link href="/contact" className="font-semibold text-amber underline underline-offset-4">Ask Dr. SK directly</Link></p>
            ) : (
              <>
                <p className="mt-1 text-base font-semibold sm:text-lg" style={{ '--i': 1 } as React.CSSProperties}>{a.count} {a.count === 1 ? 'match' : 'matches'} for {a.kind === 'job' ? 'this job description' : `“${result.asked}”`}</p>
                {a.groups.map((g, i) => (
                  <div key={g.section} className="mt-3 grid gap-x-4 gap-y-1.5 sm:grid-cols-[10rem_1fr]" style={{ '--i': i + 2 } as React.CSSProperties}>
                    <button type="button" onClick={() => open(g.section)} className="min-h-11 w-fit text-left font-semibold text-amber underline underline-offset-4 hover:bg-amber hover:text-ink sm:min-h-0 sm:self-start sm:py-1">{SECTIONS[g.section]}</button>
                    <ul className="flex flex-wrap gap-1.5">{g.titles.map((t) => <li key={t} className="border border-night-line bg-night px-2.5 py-1">{t}</li>)}</ul>
                  </div>
                ))}
              </>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
