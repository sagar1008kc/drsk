import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Plus } from 'lucide-react';
import PrintButton from '@/component/PrintButton';
import Sections from '@/component/Sections';
import { BOOK_SITE, EMAIL, GITHUB, LINKEDIN, MEDIUM } from '@/lib/links';
import { BOOKS, CERTIFICATES, CODE, DEGREES, EARLIER, EARLIER_NOTE, JOBS, PERSON, SKILLS, WELLNESS_BOOK } from '@/lib/portfolio';
import { PRODUCTS } from '@/lib/products';
import { createPageMetadata } from '@/lib/site-url';

export const metadata = createPageMetadata({ path: '/portfolio', title: `${PERSON.name}, ${PERSON.title}`, description: PERSON.summary });

const out = { target: '_blank', rel: 'noopener' } as const;

/** One row of the page. It opens in place, and each one has a look of its own. */
function Section({ id, title, line, look, children }: { id: string; title: string; line: string; look: string; children: ReactNode }) {
  return (
    <details id={id} name="portfolio" className={`section group border-b border-rule open:border-transparent ${look}`}>
      <summary className="cursor-pointer list-none focus-visible:-outline-offset-4 group-open:sticky group-open:top-0 group-open:z-10 group-open:bg-inherit print:static">
        <span className="page flex min-h-20 items-center gap-x-8 gap-y-1 py-4 sm:min-h-24">
          <span className="grid min-w-0 flex-1 gap-x-8 gap-y-0.5 md:grid-cols-[20rem_1fr] md:items-baseline">
            <h2 className="text-2xl font-bold tracking-tight sm:text-4xl">{title}</h2>
            <span className="text-base leading-snug opacity-80 sm:text-lg">{line}</span>
          </span>
          <Plus className="no-print h-8 w-8 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none" strokeWidth={1.5} aria-hidden />
        </span>
      </summary>
      <div className="page pb-16 pt-4 sm:pb-24 sm:pt-10">{children}</div>
    </details>
  );
}

const Jobs = ({ jobs, large }: { jobs: typeof JOBS; large?: boolean }) => (
  <ol>
    {jobs.map((j) => (
      <li key={j.role + j.dates} className={`grid gap-x-8 gap-y-1 border-t border-rule md:grid-cols-[20rem_1fr] md:items-baseline ${large ? 'py-6 sm:py-8' : 'py-4'}`}>
        <p className={`text-ink-soft ${large ? 'text-lg' : 'text-base'}`}>{j.dates}</p>
        <div>
          <h3 className={large ? 'text-2xl font-bold leading-tight tracking-tight sm:text-4xl' : 'text-lg font-semibold sm:text-xl'}>{j.role}</h3>
          <p className={`mt-1 text-ink-soft ${large ? 'text-lg sm:text-xl' : 'text-base'}`}>{j.org} · {j.place}</p>
        </div>
      </li>
    ))}
  </ol>
);

export default function PortfolioPage() {
  const quiet = 'inline-flex min-h-12 items-center gap-1.5 font-semibold underline underline-offset-8 decoration-white/60 hover:decoration-white';
  return (
    <>
      <section className="relative overflow-hidden bg-field text-white print:bg-white print:text-ink">
        {/* The portrait's own background is the same teal, so it fades into the page. */}
        <div className="absolute inset-y-0 right-0 hidden w-[62%] md:block print:hidden">
          <Image src="/drsk.png" alt={`${PERSON.name}, in a dark suit`} fill priority sizes="62vw" className="object-cover object-[50%_18%] [mask-image:linear-gradient(to_right,transparent,black_45%)]" />
        </div>
        <div className="relative">
          <div className="relative aspect-[5/4] w-full overflow-hidden md:hidden print:hidden">
            <Image src="/drsk.png" alt={`${PERSON.name}, in a dark suit`} fill priority sizes="100vw" className="object-cover object-[52%_0%] [mask-image:linear-gradient(to_bottom,black_60%,transparent_92%)]" />
          </div>
          <div className="page pb-10 max-md:-mt-6 md:py-20 lg:py-24">
            <div className="md:max-w-[52%] lg:max-w-[46%] print:max-w-none">
              <h1 className="text-[clamp(2.5rem,5.6vw,5.5rem)] font-bold leading-none tracking-[-0.035em]">{PERSON.name}</h1>
              <p className="mt-3 text-xl font-semibold sm:text-2xl">{PERSON.title}</p>
              <p className="mt-4 text-pretty text-lg leading-relaxed text-white/90 sm:text-xl print:text-ink">{PERSON.summary}</p>
              <p className="mt-6 hidden print:block">{EMAIL} · {LINKEDIN} · {GITHUB}</p>
              <div className="no-print mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="button bg-white text-field-deep hover:bg-paper-dim">Contact me</Link>
                <PrintButton className="button bg-field/60 ring-1 ring-inset ring-white/70 hover:bg-field-deep" />
              </div>
              <div className="no-print mt-4 flex flex-wrap gap-x-7">
                <a href={LINKEDIN} {...out} className={quiet}>LinkedIn<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
                <a href={GITHUB} {...out} className={quiet}>GitHub<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
                <a href={MEDIUM} {...out} className={quiet}>Medium<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Sections>
        <Section id="experience" title="Experience" line="Production AI and software since 2019, now Sr. AI Engineer" look="bg-paper">
          <Jobs jobs={JOBS} large />
          <div className="mt-10 grid gap-x-8 gap-y-2 md:grid-cols-[20rem_1fr] md:items-baseline"><h3 className="text-xl font-bold tracking-tight sm:text-2xl">Earlier</h3><p className="text-base text-ink-soft sm:text-lg">{EARLIER_NOTE}</p></div>
          <div className="mt-4"><Jobs jobs={EARLIER} /></div>
        </Section>

        <Section id="projects" title="Projects" line="Three live products, and the code behind them" look="open:bg-ink open:text-white">
          <ul className="grid gap-px overflow-hidden rounded-2xl bg-white/20 lg:grid-cols-3">
            {PRODUCTS.map((p) => (
              <li key={p.name} className="bg-ink">
                <a href={p.href} {...out} className="flex h-full flex-col p-6 transition-colors hover:bg-field focus-visible:-outline-offset-4 sm:p-8">
                  <span className="flex items-start justify-between gap-4"><h3 className="text-2xl font-bold tracking-tight sm:text-3xl">{p.name}</h3><ArrowUpRight className="h-7 w-7 shrink-0" strokeWidth={1.5} aria-label="opens in a new tab" /></span>
                  <span className="mt-3 text-lg leading-relaxed text-white/85">{p.what}</span>
                  <span className="mt-auto pt-6 text-base text-white/75">{p.host}</span>
                </a>
              </li>
            ))}
          </ul>
          <h3 className="mt-12 text-xl font-bold tracking-tight sm:text-2xl">Code on GitHub</h3>
          <ul className="mt-3">
            {CODE.map((c) => (
              <li key={c.name} className="border-t border-white/20">
                <a href={`${GITHUB}/${c.name}`} {...out} className="grid gap-x-8 gap-y-1 py-4 hover:underline md:grid-cols-[20rem_1fr] md:items-baseline"><span className="text-lg font-semibold [overflow-wrap:anywhere]">{c.name}</span><span className="text-base leading-relaxed text-white/85 sm:text-lg">{c.what}</span></a>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills" line="Agents, RAG and MCP on Azure, Google Cloud and open source" look="open:bg-paper-dim">
          <dl>
            {SKILLS.map(([group, items]) => (
              <div key={group} className="grid gap-x-8 gap-y-2 border-t border-rule py-6 md:grid-cols-[20rem_1fr] md:items-baseline">
                <dt className="text-base text-ink-soft sm:text-lg">{group}</dt>
                <dd className="text-xl font-semibold leading-relaxed tracking-tight sm:text-3xl sm:leading-snug">{items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education" line="Doctorate in information systems, with a background in mathematics" look="bg-paper">
          <ul className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {DEGREES.map((d) => (
              <li key={d.degree} className="border-l-4 border-field pl-5 sm:pl-7">
                <h3 className="text-2xl font-bold leading-tight tracking-tight sm:text-3xl">{d.degree}</h3>
                <p className="mt-2 text-lg leading-snug">{d.field}</p>
                <p className="mt-1 text-base text-ink-soft">{d.school}</p>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="certifications" title="Certifications" line="AI, cloud and security, eight in total" look="open:bg-paper-dim">
          <ul className="grid gap-3 [@media(min-width:22rem)]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            {CERTIFICATES.map((c) => {
              const inside = (
                <>
                  <span className="relative block h-24 w-full sm:h-32"><Image src={c.image} alt="" fill sizes="16rem" className="object-contain" /></span>
                  <h3 className="mt-5 text-lg font-bold leading-tight">{c.name}</h3>
                  <span className="mt-1 text-base leading-snug text-ink-soft">{c.by}</span>
                  {c.href ? <span className="mt-2 inline-flex items-center gap-1 font-semibold text-field">Verify<ArrowUpRight className="h-4 w-4" aria-hidden /></span> : null}
                </>
              );
              const card = 'flex h-full flex-col rounded-2xl bg-white p-4 sm:p-6';
              return <li key={c.name}>{c.href ? <a href={c.href} {...out} className={`${card} hover:ring-2 hover:ring-field`}>{inside}</a> : <div className={card}>{inside}</div>}</li>;
            })}
          </ul>
        </Section>

        <Section id="books" title="Books" line="Four books on AI engineering and security" look="open:bg-field open:text-white">
          <ul className="grid gap-8 md:grid-cols-2 md:gap-10 lg:grid-cols-4">
            {BOOKS.map((b) => (
              <li key={b.title}>
                <a href={b.href} {...out} className="group/book flex gap-5 lg:flex-col">
                  <span className="relative block aspect-[5/8] w-28 shrink-0 self-start overflow-hidden rounded-r-md shadow-[0_1rem_2rem_rgba(0,0,0,0.3)] transition-transform group-hover/book:-translate-y-1.5 motion-reduce:transition-none sm:w-36 lg:w-full"><Image src={b.image} alt="" fill sizes="(min-width: 1024px) 20rem, 9rem" className="object-cover" /></span>
                  <span className="self-center lg:mt-1 lg:self-auto"><h3 className="text-xl font-bold leading-tight tracking-tight sm:text-2xl">{b.title}</h3><span className="mt-2 block text-base leading-relaxed text-white/90 sm:text-lg">{b.what}</span><span className="mt-2 inline-flex items-center gap-1 font-semibold underline underline-offset-4">On Amazon<ArrowUpRight className="h-4 w-4" aria-hidden /></span></span>
                </a>
              </li>
            ))}
          </ul>
          <p className="mt-12 text-lg"><a href={BOOK_SITE} {...out} className="font-semibold underline underline-offset-4">Free guides from these books</a></p>
          <p className="mt-3 text-lg">Also by Dr. SK: <a href={WELLNESS_BOOK.href} {...out} className="font-semibold underline underline-offset-4">{WELLNESS_BOOK.title}</a>, on inner peace and relationships.</p>
        </Section>
      </Sections>
    </>
  );
}
