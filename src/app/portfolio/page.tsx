import type { CSSProperties, ReactNode } from 'react';
import Image from 'next/image';
import { ArrowUpRight, Plus } from 'lucide-react';
import ContactForm from '@/component/ContactForm';
import PrintButton from '@/component/PrintButton';
import Sections from '@/component/Sections';
import Shell from '@/component/Shell';
import { EMAIL, GITHUB, LINKEDIN, MEDIUM } from '@/lib/links';
import { CERTIFICATES, CODE, DEGREES, EARLIER, EARLIER_NOTE, JOBS, PERSON, SKILLS } from '@/lib/portfolio';
import { PRODUCTS, type Product } from '@/lib/products';
import { createPageMetadata } from '@/lib/site-url';

export const viewport = { themeColor: '#0f1217' };
export const metadata = createPageMetadata({ path: '/portfolio', title: `${PERSON.name}, ${PERSON.title}`, description: PERSON.summary, ogImage: '/share-portfolio.png' });

const out = { target: '_blank', rel: 'noopener' } as const;

/** One line of the list. It opens in place, in black. */
function Section({ id, title, line, print = true, children }: { id: string; title: string; line: string; print?: boolean; children: ReactNode }) {
  return (
    <details id={id} name="portfolio" className={`section group border-b border-fog-line open:border-night open:bg-night open:text-white ${print ? 'prints' : 'no-print'}`}>
      <summary className="cursor-pointer list-none hover:bg-ink hover:text-white focus-visible:-outline-offset-4 group-open:sticky group-open:top-0 group-open:z-10 group-open:border-b group-open:border-white/15 group-open:bg-night print:static">
        <span className="page flex min-h-[var(--row)] items-center gap-x-6">
          <span className="grid min-w-0 flex-1 items-center gap-x-8 sm:grid-cols-[minmax(0,0.75fr)_1fr]">
            <h2 className="text-[clamp(1.375rem,min(3.4vw,3.9svh),3rem)] font-bold leading-none tracking-[-0.035em]">{title}</h2>
            <span className="text-[clamp(0.9375rem,2svh,1.25rem)] leading-tight opacity-80 max-sm:hidden print:block">{line}</span>
          </span>
          <Plus className="no-print h-[clamp(1.5rem,3.4svh,2rem)] w-[clamp(1.5rem,3.4svh,2rem)] shrink-0 transition-transform group-open:rotate-45 group-open:text-amber motion-reduce:transition-none" strokeWidth={1.5} aria-hidden />
        </span>
      </summary>
      <div className="page pb-12 pt-7 sm:pb-16 sm:pt-9">{children}</div>
    </details>
  );
}

const vars = (v: Record<`--${string}`, string>) => v as CSSProperties;
const step = 'grid gap-x-10 gap-y-1 lg:grid-cols-[13rem_1fr]';

const Jobs = ({ jobs, large }: { jobs: typeof JOBS; large?: boolean }) => jobs.map((j) => (
  <li key={j.role + j.dates} className="node" style={vars({ '--first': '1.75rem', '--gap': large ? '1.75rem' : '1.25rem' })}>
    <div className={step}>
      <p className="text-[0.9375rem] font-semibold leading-7 text-amber">{j.dates}</p>
      <div>
        <h3 className={large ? 'text-xl font-bold leading-7 tracking-tight sm:text-2xl sm:leading-7' : 'text-lg font-semibold leading-7'}>{j.role}</h3>
        <p className="mt-0.5 text-base leading-snug text-night-soft">{j.org} · {j.place}</p>
      </div>
    </div>
  </li>
));

/** A live product: its picture, what it is for, and its parts. */
const ProductStep = ({ product: p }: { product: Product }) => (
  <li className="node" style={vars({ '--accent': p.accent, '--first': '2.5rem', '--gap': '3rem' })}>
    <div>
      <h3 className="text-3xl font-bold leading-10 tracking-[-0.04em] sm:text-4xl sm:leading-10">{p.name}</h3>
      <div className="mt-3 grid gap-x-10 gap-y-6 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <a href={p.href} {...out} tabIndex={-1} aria-hidden className="no-print block overflow-hidden rounded-xl border border-white/15 shadow-[0_0_4rem_-1.25rem_var(--accent)] transition-transform duration-300 hover:scale-[1.015] motion-reduce:transition-none">
          <Image src={p.image} alt="" width={1600} height={925} sizes="(min-width: 1024px) 48vw, 90vw" className="h-auto w-full" />
        </a>
        <div>
          <p className="text-balance text-xl font-semibold leading-snug text-[var(--accent)] sm:text-2xl">{p.hook}</p>
          <p className="mt-1.5 text-base leading-relaxed text-night-soft sm:text-lg">{p.what}</p>
          <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {p.parts.map((x) => (
              <div key={x.name} className="border-t border-white/20 pt-2.5">
                <dt className="font-bold">{x.name}</dt>
                <dd className="mt-0.5 text-pretty text-[0.9375rem] leading-snug text-night-soft">{x.what}</dd>
              </div>
            ))}
          </dl>
          <a href={p.href} {...out} className="button mt-6 rounded-full bg-[var(--accent)] text-base text-ink hover:bg-white">Visit {p.host}<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
        </div>
      </div>
    </div>
  </li>
);

export default function PortfolioPage() {
  const quiet = 'inline-flex min-h-12 items-center gap-1.5 text-[0.9375rem] font-medium underline underline-offset-8 decoration-white/50 hover:text-amber hover:decoration-amber';
  return (
    <Shell page="portfolio">
      <div className="fit flex flex-1 flex-col">
      <div className="prints">
        <section className="fit-top page relative grid items-center gap-x-10 lg:grid-cols-[1.7fr_1fr]">
          <div className="py-2 sm:max-lg:py-8 sm:max-lg:pr-[calc(min(38vw,24svh)+1.5rem)] lg:py-[1.6svh]">
            <div className="flex flex-col justify-center max-sm:min-h-[min(38vw,24svh)] print:min-h-0">
              <h1 className="text-[clamp(3.25rem,min(17vw,13svh),6rem)] font-bold leading-[0.95] tracking-[-0.055em] lg:text-[clamp(3.5rem,min(12vw,14.5svh),13rem)]">{PERSON.name}</h1>
              <p className="mt-2 text-lg font-semibold sm:text-2xl lg:mt-[1.4svh] lg:text-[clamp(1.25rem,3.2svh,1.875rem)]">{PERSON.title}</p>
            </div>
            <p className="mt-2 max-w-3xl text-pretty text-base leading-normal text-night-soft lg:mt-[1.2svh] lg:text-[clamp(1rem,2.2svh,1.25rem)]">{PERSON.summary}</p>
            <p className="mt-6 hidden print:block">{EMAIL} · {LINKEDIN} · {GITHUB}</p>
            <div className="no-print mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 lg:mt-[2.4svh]">
              <div className="flex flex-wrap gap-3">
                <a href="#contact" className="button bg-white !px-4 !text-base xl:!px-5 text-ink hover:bg-amber">Contact</a>
                <PrintButton className="button whitespace-nowrap border border-white/60 !px-4 !text-base xl:!px-5 hover:border-amber hover:text-amber" />
              </div>
              <div className="flex gap-x-5">
                <a href={LINKEDIN} {...out} className={quiet}>LinkedIn<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
                <a href={GITHUB} {...out} className={quiet}>GitHub<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
                <a href={MEDIUM} {...out} className={quiet}>Medium<ArrowUpRight className="h-4 w-4" aria-hidden /></a>
              </div>
            </div>
          </div>
          {/* The portrait, set in the names of the skills below. Beside the name on small screens. */}
          <div className="no-print max-lg:absolute max-lg:right-5 max-sm:top-2 sm:max-lg:bottom-0 max-lg:h-[min(38vw,24svh)] max-lg:w-[min(38vw,24svh)] sm:max-lg:right-8 lg:relative lg:h-full">
            <Image src="/dr-sk-letters.webp" alt={`Portrait of ${PERSON.name}, made of the names of skills such as Python, RAG and Kubernetes`} fill priority sizes="(min-width: 1024px) 45vw, 15rem" className="portrait object-contain object-bottom" />
          </div>
        </section>
      </div>

      <div className="squares flex-1 text-ink">
      <Sections>
        <Section id="experience" title="Experience" line="Software engineering career since 2019">
          <ol>
            <Jobs jobs={JOBS} large />
            <Jobs jobs={EARLIER} />
          </ol>
          <p className="mt-6 max-w-2xl border-t border-white/15 pt-4 text-base text-night-soft">{EARLIER_NOTE}</p>
        </Section>

        <Section id="projects" title="Projects" line="Three live products, and the code behind them">
          <ol>
            {PRODUCTS.map((p) => <ProductStep key={p.name} product={p} />)}
            <li className="node" style={vars({ '--first': '2rem' })}>
              <div>
                <h3 className="text-2xl font-bold leading-8 tracking-tight">Code on GitHub</h3>
                <ul className="mt-3 grid gap-x-10 md:grid-cols-2">
                  {CODE.map((c) => (
                    <li key={c.name}>
                      <a href={`${GITHUB}/${c.name}`} {...out} className="block h-full border-t border-white/20 py-3 hover:text-amber"><span className="block font-bold [overflow-wrap:anywhere]">{c.name}</span><span className="mt-0.5 block text-[0.9375rem] leading-snug text-night-soft">{c.what}</span></a>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          </ol>
        </Section>

        <Section id="skills" title="Skills" line="Agents, RAG and MCP on Azure, Google Cloud and open source">
          <dl>
            {SKILLS.map(([group, items]) => (
              <div key={group} className="node" style={vars({ '--first': '2.25rem' })}>
                <div className={step}>
                  <dt className="text-lg font-semibold leading-9 lg:text-base lg:leading-9">{group}</dt>
                  <dd className="flex flex-wrap items-start gap-2">{items.map((s) => <span key={s} className="rounded-full border border-white/30 px-3.5 py-1 text-[0.9375rem] font-medium leading-[1.625rem]">{s}</span>)}</dd>
                </div>
              </div>
            ))}
          </dl>
        </Section>

        <Section id="education" title="Education" line="Doctorate in business administration, with a background in mathematics">
          <ol>
            {DEGREES.map((d) => (
              <li key={d.degree} className="node" style={vars({ '--first': '2.25rem', '--gap': '2rem' })}>
                <div>
                  <h3 className="text-2xl font-bold leading-9 tracking-[-0.03em] sm:text-3xl sm:leading-9">{d.degree}</h3>
                  <p className="mt-0.5 text-lg leading-snug">{d.field}</p>
                  <p className="mt-0.5 text-base text-night-soft">{d.school}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="certifications" title="Certifications" line="AI, cloud and security, eight in total">
          <ul>
            {CERTIFICATES.map((c) => (
              <li key={c.name} className="node" style={vars({ '--first': '3.5rem', '--gap': '0.875rem' })}>
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="relative block h-14 w-14 shrink-0 rounded-xl bg-white"><Image src={c.image} alt="" fill sizes="4rem" className="object-contain p-1.5" /></span>
                  <div className="min-w-0 max-sm:flex-1">
                    <h3 className="text-lg font-bold leading-tight sm:text-xl">{c.name}</h3>
                    <p className="text-base leading-snug text-night-soft">{c.by}</p>
                  </div>
                  {c.href ? <a href={c.href} {...out} className="inline-flex min-h-11 items-center gap-1 font-semibold underline underline-offset-4 hover:text-amber">Verify<ArrowUpRight className="h-4 w-4" aria-hidden /><span className="sr-only">{c.name}</span></a> : null}
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact" line="A role, a project or a book" print={false}>
          <div className="grid gap-x-16 gap-y-8 lg:grid-cols-2">
            <ol>
              <li className="node"><div><h3 className="text-xl font-bold leading-7">Write</h3><a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center text-lg font-semibold text-amber underline underline-offset-8 sm:text-xl">{EMAIL}</a></div></li>
              <li className="node"><div><h3 className="text-xl font-bold leading-7">Get a reply</h3><p className="mt-0.5 text-lg leading-snug text-night-soft">Usually within one or two business days.</p></div></li>
              <li className="node"><div><h3 className="text-xl font-bold leading-7">Privacy</h3><p className="mt-0.5 max-w-xl text-base leading-relaxed text-night-soft">Your name, email and message are used to answer you, and your IP address to stop spam. Our hosting and email services process them for us. To see or delete your data, write to the address above. SK Creation is part of SMIND BUSINESS LLC.</p></div></li>
            </ol>
            <ContactForm />
          </div>
        </Section>
      </Sections>
      </div>
      </div>
    </Shell>
  );
}
