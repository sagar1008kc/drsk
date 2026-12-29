import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import Ask from '@/component/Ask';
import Book from '@/component/Book';
import PrintButton from '@/component/PrintButton';
import Sections from '@/component/Sections';
import Shell from '@/component/Shell';
import { AXIS, span } from '@/lib/dates';
import { BOOK_SITE, EMAIL, GITHUB, LINKEDIN, MEDIUM } from '@/lib/links';
import { BOOKS, CERTIFICATES, CODE, DEGREES, EARLIER, EARLIER_NOTE, JOBS, PERSON, SKILLS, WELLNESS_BOOK } from '@/lib/portfolio';
import { PRODUCTS } from '@/lib/products';
import { createPageMetadata } from '@/lib/site-url';

export const viewport = { themeColor: '#0f1217' };
export const metadata = createPageMetadata({ path: '/portfolio', title: `${PERSON.name}, ${PERSON.title}`, description: PERSON.summary });

const out = { target: '_blank', rel: 'noopener' } as const;

/** One line of the listing. It opens in place, and each one is a small site of its own. */
function Section({ id, title, line, look, children }: { id: string; title: string; line: string; look: string; children: ReactNode }) {
  return (
    <details id={id} name="portfolio" className={`section group border-t border-night-line ${look}`}>
      <summary className="cursor-pointer list-none hover:bg-amber hover:text-ink focus-visible:-outline-offset-4 group-open:sticky group-open:top-0 group-open:z-10 group-open:bg-inherit group-open:hover:bg-amber print:static">
        <span className="page flex min-h-20 items-center gap-x-8 py-4 sm:min-h-24">
          <span className="grid min-w-0 flex-1 gap-x-8 gap-y-1 lg:grid-cols-[minmax(22rem,0.8fr)_1fr] lg:items-baseline">
            <h2 className="font-mono text-[1.375rem] font-bold leading-tight tracking-tight sm:text-4xl 2xl:text-5xl">{title}</h2>
            <span className="text-base leading-snug opacity-80 sm:text-lg 2xl:text-xl">{line}</span>
          </span>
          <Plus className="no-print h-8 w-8 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" strokeWidth={1.5} aria-hidden />
        </span>
      </summary>
      <div className="page pb-16 pt-4 sm:pb-24 sm:pt-10">{children}</div>
    </details>
  );
}

const YEARS = [2010, 2015, 2020, 2025];
const at = (y: number) => `${((y - AXIS.from) / (AXIS.to - AXIS.from)) * 100}%`;

/** Jobs to scale: each bar covers the months it lasted. */
const Jobs = ({ jobs, large }: { jobs: typeof JOBS; large?: boolean }) => (
  <ol>
    {jobs.map((j) => {
      const bar = span(j.dates);
      return (
        <li key={j.role + j.dates} className={`grid gap-x-10 gap-y-3 lg:grid-cols-2 lg:items-center ${large ? 'py-5 sm:py-6' : 'py-3'}`}>
          <div>
            <h3 className={large ? 'text-2xl font-bold leading-tight tracking-tight sm:text-3xl' : 'text-lg font-semibold sm:text-xl'}>{j.role}</h3>
            <p className={`mt-1 text-night-soft ${large ? 'text-lg' : 'text-base'}`}>{j.org} · {j.place}</p>
            <p className="mt-1 font-mono text-[0.875rem] text-night-soft">{j.dates}</p>
          </div>
          <div className="relative h-4 bg-night-up print:hidden" aria-hidden>
            {YEARS.map((y) => <span key={y} className="absolute inset-y-0 w-px bg-night-line" style={{ left: at(y) }} />)}
            <span className={`absolute inset-y-0 min-w-2 ${large ? 'bg-amber' : 'bg-[#7f8996]'}`} style={{ left: `min(${bar.left}%, 100% - 0.5rem)`, width: `${bar.width}%` }} />
          </div>
        </li>
      );
    })}
  </ol>
);

export default function PortfolioPage() {
  const quiet = 'inline-flex min-h-12 items-center gap-1.5 font-mono text-[0.9375rem] font-medium underline underline-offset-8 decoration-white/50 hover:text-amber hover:decoration-amber';
  return (
    <Shell tone="night">
      <div className="grid-lines prints">
        <section className="page grid items-end gap-x-10 lg:grid-cols-[1.15fr_1fr]">
          <div className="pb-8 pt-4 sm:pt-8 lg:pb-14 lg:pt-10">
            <h1 className="font-mono text-[clamp(3.25rem,9vw,9.5rem)] font-extrabold leading-[0.95] tracking-[-0.06em] [word-spacing:-0.35em]">{PERSON.name}</h1>
            <p className="mt-4 text-xl font-semibold sm:mt-6 sm:text-3xl">{PERSON.title}</p>
            <p className="mt-3 max-w-2xl text-pretty text-lg leading-relaxed text-night-soft sm:mt-4 sm:text-xl">{PERSON.summary}</p>
            <p className="mt-6 hidden print:block">{EMAIL} · {LINKEDIN} · {GITHUB}</p>
            <div className="no-print mt-6 flex flex-wrap gap-3 sm:mt-8">
              <Link href="/contact" className="button bg-white text-ink hover:bg-amber">Contact</Link>
              <PrintButton className="button border border-white/60 hover:border-amber hover:text-amber" />
            </div>
            <div className="no-print mt-3 flex flex-wrap gap-x-7">
              <a href={LINKEDIN} {...out} className={quiet}>LinkedIn<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
              <a href={GITHUB} {...out} className={quiet}>GitHub<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
              <a href={MEDIUM} {...out} className={quiet}>Medium<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
            </div>
          </div>
          {/* The portrait, set in the names of the skills below. */}
          <div className="no-print relative mx-auto aspect-[989/1009] w-full max-w-[22rem] max-lg:order-first sm:max-w-[30rem] lg:max-w-none">
            <Image src="/dr-sk-letters.webp" alt={`Portrait of ${PERSON.name}, made of the names of skills such as Python, RAG and Kubernetes`} fill priority sizes="(min-width: 1024px) 45vw, 30rem" className="portrait object-contain object-bottom" />
          </div>
        </section>
        <div className="page relative pb-12 sm:pb-16"><Ask /></div>
      </div>

      <Sections>
        <Section id="experience" title="Experience" line="Production AI and software since 2019, now Sr. AI Engineer" look="prints bg-night">
          <div className="relative mb-2 ml-[calc(50%+1.25rem)] h-6 font-mono text-[0.875rem] text-night-soft max-lg:hidden print:hidden" aria-hidden>{YEARS.map((y) => <span key={y} className="absolute" style={{ left: at(y) }}>{y}</span>)}</div>
          <Jobs jobs={JOBS} large />
          <div className="mb-3 mt-10 border-t border-night-line pt-8"><h3 className="text-xl font-bold tracking-tight sm:text-2xl">Earlier</h3><p className="mt-1 text-base text-night-soft sm:text-lg">{EARLIER_NOTE}</p></div>
          <Jobs jobs={EARLIER} />
        </Section>

        <Section id="projects" title="Projects" line="Three live products, and the code behind them" look="prints open:bg-paper open:text-ink">
          <ul>
            {PRODUCTS.map((p) => (
              <li key={p.name}>
                <a href={p.href} {...out} className="group/p -mx-5 grid gap-x-10 gap-y-2 px-5 py-6 transition-colors hover:bg-ink hover:text-white focus-visible:-outline-offset-4 sm:-mx-8 sm:px-8 sm:py-9 lg:grid-cols-[1.2fr_1fr_auto] lg:items-center">
                  <h3 className="text-[2rem] font-bold leading-none tracking-[-0.04em] sm:text-6xl 2xl:text-7xl">{p.name}</h3>
                  <span className="text-lg leading-snug sm:text-xl">{p.what}<span className="mt-1.5 block font-mono text-[0.875rem] opacity-75">{p.host}</span></span>
                  <ArrowUpRight className="h-12 w-12 transition-transform group-hover/p:-translate-y-1 group-hover/p:translate-x-1 motion-reduce:transition-none max-lg:hidden" strokeWidth={1.25} aria-hidden />
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mt-10 border-t border-silver-deep pt-8 text-xl font-bold tracking-tight sm:text-2xl">Code on GitHub</h3>
          <ul className="mt-2 grid gap-x-10 md:grid-cols-2">
            {CODE.map((c) => (
              <li key={c.name}>
                <a href={`${GITHUB}/${c.name}`} {...out} className="block py-4 hover:underline"><span className="block font-mono text-[0.9375rem] font-bold [overflow-wrap:anywhere] sm:text-base">{c.name}</span><span className="mt-1 block text-base leading-relaxed text-ink-soft sm:text-lg">{c.what}</span></a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills" line="Agents, RAG and MCP on Azure, Google Cloud and open source" look="prints grid-lines">
          <dl className="grid gap-x-10 gap-y-9 sm:grid-cols-2 xl:grid-cols-3">
            {SKILLS.map(([group, items]) => (
              <div key={group}>
                <dt className="text-lg text-night-soft">{group}</dt>
                <dd className="mt-2.5 flex flex-wrap gap-2">{items.map((s) => <span key={s} data-term={s} className="border border-night-line bg-night px-3 py-1.5 font-mono text-[0.9375rem] font-medium sm:text-base">{s}</span>)}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education" line="Doctorate in information systems, with a background in mathematics" look="prints open:bg-white open:text-ink">
          <ul className="mx-auto max-w-4xl text-center">
            {DEGREES.map((d, i) => (
              <li key={d.degree} className={i ? 'mt-10 sm:mt-14' : ''}>
                <h3 className={`text-balance font-bold leading-[1.05] tracking-[-0.035em] ${i ? 'text-2xl sm:text-4xl' : 'text-[2rem] sm:text-7xl'}`}>{d.degree}</h3>
                <p className="mt-3 text-balance text-lg leading-snug sm:text-xl">{d.field}</p>
                <p className="mt-1 text-base text-ink-soft sm:text-lg">{d.school}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="certifications" title="Certifications" line="AI, cloud and security, eight in total" look="prints open:bg-amber open:text-ink">
          <ul className="grid gap-2 [@media(min-width:22rem)_and_(max-width:1023px)]:grid-cols-2 sm:gap-3 lg:grid-cols-4">
            {CERTIFICATES.map((c) => {
              const inside = (
                <>
                  <span className="relative block h-24 w-full sm:h-36"><Image src={c.image} alt="" fill sizes="16rem" className="object-contain" /></span>
                  <h3 data-term={c.name} className="mt-5 w-fit text-lg font-bold leading-tight">{c.name}</h3>
                  <span className="mt-1 text-base leading-snug text-ink-soft">{c.by}</span>
                  {c.href ? <span className="mt-2 inline-flex items-center gap-1 font-semibold underline underline-offset-4">Verify<ArrowUpRight className="h-4 w-4" aria-hidden /></span> : null}
                </>
              );
              const card = 'flex h-full flex-col bg-white p-4 sm:p-6';
              return <li key={c.name}>{c.href ? <a href={c.href} {...out} className={`${card} hover:ring-4 hover:ring-ink`}>{inside}</a> : <div className={card}>{inside}</div>}</li>;
            })}
          </ul>
        </Section>

        <Section id="books" title="Books" line="Four books on AI engineering and security" look="prints overflow-x-clip open:bg-silver open:text-ink">
          <ul className="grid grid-cols-2 gap-y-10 pt-4 [--book:min(32vw,12rem)] lg:grid-cols-4 lg:[--book:min(17vw,16rem)]">
            {BOOKS.map((b) => <li key={b.title}><Book book={b} /><p className="mx-auto mt-2 max-w-[17rem] px-2 text-center text-base leading-snug text-ink-soft max-sm:hidden">{b.what}</p></li>)}
          </ul>
          <p className="mt-10 text-lg"><a href={BOOK_SITE} {...out} className="font-semibold underline underline-offset-4">Free guides from these books</a></p>
          <p className="mt-3 text-lg">Also by Dr. SK: <a href={WELLNESS_BOOK.href} {...out} className="font-semibold underline underline-offset-4">{WELLNESS_BOOK.title}</a>, on inner peace and relationships.</p>
        </Section>
      </Sections>
      <div className="border-t border-night-line" />
    </Shell>
  );
}
