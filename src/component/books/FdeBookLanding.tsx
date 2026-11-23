import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bot,
  Boxes,
  Brain,
  CheckCircle2,
  Database,
  Eye,
  Gauge,
  Layers,
  Network,
  Plug,
  ShieldCheck,
  ShoppingCart,
  Headset,
  Handshake,
  FileText,
  Users,
  Wrench,
} from 'lucide-react';
import { FDE_BOOK, FDE_BOOK_HREF } from '@/lib/featured-books';

const AMAZON_LINK_PROPS = {
  href: FDE_BOOK_HREF,
  target: '_blank',
  rel: 'noopener noreferrer',
} as const;

const PROBLEMS = [
  {
    title: 'The demo works. Production doesn’t.',
    body: 'Prototypes skip the hard parts: messy data, real users, latency budgets, failure handling, and cost.',
  },
  {
    title: 'Agents without guardrails',
    body: 'Tool-calling agents that can act on real systems need permissions, human review, and clear limits.',
  },
  {
    title: 'No way to measure quality',
    body: 'Without evaluation and observability, teams can’t tell whether a change made the system better or worse.',
  },
];

const LEARN = [
  { icon: Bot, title: 'AI agents', body: 'Planning, reasoning loops, and when an agent is the right tool.' },
  { icon: Database, title: 'RAG', body: 'Chunking, retrieval strategies, hybrid search, and grounding answers.' },
  { icon: Plug, title: 'MCP', body: 'Connecting models to tools and data through the Model Context Protocol.' },
  { icon: Network, title: 'A2A', body: 'Agent-to-agent communication and delegation across systems.' },
  { icon: Boxes, title: 'Multi-agent systems', body: 'Orchestrator and specialist patterns, routing, and hand-offs.' },
  { icon: Wrench, title: 'Tool calling', body: 'Designing safe, well-typed tools that agents can use reliably.' },
  { icon: Brain, title: 'Memory', body: 'Short-term context, long-term memory, and state across sessions.' },
  { icon: ShieldCheck, title: 'Guardrails & HITL', body: 'Policy checks, approvals, and human-in-the-loop review.' },
  { icon: Gauge, title: 'Evaluation', body: 'Test sets, LLM-as-judge, and regression checks before you ship.' },
  { icon: Eye, title: 'Observability', body: 'Tracing, logging, cost and latency monitoring in production.' },
  { icon: Layers, title: 'Production architecture', body: 'Reference designs that scale from MVP to enterprise.' },
];

const LIFECYCLE_DETAIL: Record<string, string> = {
  'Discovery & Scoping': 'Find the real problem, the users, and what success looks like.',
  Requirements: 'Turn goals into functional, data, latency, and compliance requirements.',
  'MVP Architecture': 'Ship the smallest system that proves value end to end.',
  'Production Design': 'Harden the design for real traffic, data, and edge cases.',
  'Security & Reliability': 'Access control, guardrails, fallbacks, and failure modes.',
  'Deployment & Scaling': 'Rollout strategy, infrastructure, and cost at scale.',
  'Evaluation & Observability': 'Measure quality continuously and catch regressions early.',
};

const SCENARIO_DETAIL: Record<string, { icon: typeof Bot; body: string }> = {
  'Enterprise RAG & Knowledge Assistant': {
    icon: BookOpen,
    body: 'Answer questions over internal documents with citations, access control, and freshness.',
  },
  'Intelligent Invoice Automation Agent': {
    icon: FileText,
    body: 'Extract, validate, and route invoices with human approval for exceptions.',
  },
  'Agentic Commerce & Product Discovery': {
    icon: ShoppingCart,
    body: 'Help shoppers find, compare, and buy products through conversational search.',
  },
  'Customer Service & Case Resolution Agent': {
    icon: Headset,
    body: 'Triage, resolve, and escalate support cases across tools and channels.',
  },
  'AI Sales & Customer Onboarding Agent': {
    icon: Handshake,
    body: 'Qualify leads and guide new customers through onboarding steps.',
  },
};

const AUDIENCE = [
  { title: 'AI engineers', body: 'Moving from notebooks and demos to systems that run in production.' },
  { title: 'Forward-deployed engineers', body: 'Working on-site with customers to deliver AI solutions that stick.' },
  { title: 'Software engineers', body: 'Adding agents, RAG, and LLM features to existing products.' },
  { title: 'System architects', body: 'Designing reliable, secure, and observable agentic platforms.' },
];

const FAQ = [
  {
    q: 'What is forward-deployed engineering?',
    a: 'Forward-deployed engineers work closely with customers to turn a real business problem into a working, deployed system. This book applies that approach to AI: from scoping to production operations.',
  },
  {
    q: 'Do I need prior AI experience?',
    a: 'Basic software engineering experience helps. The book covers fundamentals like agents, RAG, and tool calling before moving into system design.',
  },
  {
    q: 'Is it theory or practical?',
    a: 'Practical. Concepts are applied through five scenario-based system designs that walk the full lifecycle, from discovery to evaluation and observability.',
  },
  {
    q: 'Will it help with system design interviews?',
    a: 'Yes. The lifecycle and scenarios mirror how AI system design questions are structured, so you can practise reasoning through requirements, trade-offs, and production concerns.',
  },
  {
    q: 'Which formats are available?',
    a: `Ebook (${FDE_BOOK.pricing?.ebook}) and paperback (${FDE_BOOK.pricing?.paperback}), both on Amazon.`,
  },
];

function AmazonButton({ label = 'Buy on Amazon', className = '' }: { label?: string; className?: string }) {
  return (
    <a
      {...AMAZON_LINK_PROPS}
      className={`group inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#0d9488] px-7 py-3 text-sm font-bold text-white shadow-[0_0_32px_rgba(13,148,136,0.45)] transition hover:bg-teal-600 ${className}`}
    >
      {label}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
    </a>
  );
}

function SectionHeading({ eyebrow, title, body }: { eyebrow: string; title: string; body?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-600">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl">{title}</h2>
      {body ? <p className="mt-4 text-base leading-relaxed text-zinc-600">{body}</p> : null}
    </div>
  );
}

export default function FdeBookLanding() {
  const lifecycle = FDE_BOOK.lifecycle ?? [];
  const scenarios = FDE_BOOK.scenarios ?? [];

  return (
    <main className="bg-white text-zinc-900">
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#050810] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_18%_50%,rgba(13,148,136,0.22),transparent_58%),radial-gradient(ellipse_50%_45%_at_88%_20%,rgba(45,212,191,0.1),transparent_50%)]" />
        <div className="pointer-events-none absolute -left-24 top-1/2 h-[28rem] w-[28rem] -translate-y-1/2 rounded-full bg-teal-500/15 blur-3xl" />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-8 sm:pb-20 lg:px-12">
          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 transition hover:text-teal-300"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden />
            All books
          </Link>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-16">
            <a {...AMAZON_LINK_PROPS} className="group relative mx-auto block w-full max-w-[20rem] sm:max-w-[24rem]">
              <div className="absolute inset-[8%] rounded-full bg-teal-400/25 blur-3xl transition group-hover:bg-teal-300/35" />
              <Image
                src={FDE_BOOK.image}
                alt={FDE_BOOK.alt}
                width={720}
                height={1080}
                priority
                sizes="(max-width: 1024px) 70vw, 400px"
                className="relative h-auto w-full object-contain drop-shadow-[0_28px_60px_rgba(13,148,136,0.35)] transition duration-500 group-hover:scale-[1.03]"
              />
            </a>

            <div className="text-center lg:text-left">
              <span className="inline-flex items-center rounded-full border border-teal-400/40 bg-teal-500/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-teal-200">
                New release
              </span>
              <h1 className="mt-5 text-4xl font-black tracking-tight sm:text-5xl md:leading-[1.08]">
                {FDE_BOOK.title}
              </h1>
              <p className="mt-3 text-sm font-semibold uppercase tracking-[0.22em] text-teal-300 sm:text-base">
                Fundamentals &amp; System Design
              </p>
              <p className="mt-6 text-xl font-semibold leading-snug text-teal-50 sm:text-2xl">{FDE_BOOK.tagline}</p>
              <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-zinc-400 lg:mx-0">{FDE_BOOK.body}</p>
              <p className="mt-4 text-sm text-zinc-400">
                By <span className="font-semibold text-zinc-200">Dr. Sagar Khatri</span>
              </p>

              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center lg:justify-start">
                <AmazonButton />
                <a
                  href="#inside"
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-teal-400/50 hover:text-white"
                >
                  See what’s inside
                </a>
              </div>

              {FDE_BOOK.pricing ? (
                <p className="mt-5 text-sm text-zinc-400">
                  Ebook <span className="font-bold text-white">{FDE_BOOK.pricing.ebook}</span>
                  <span className="mx-2 text-zinc-600">·</span>
                  Paperback <span className="font-bold text-white">{FDE_BOOK.pricing.paperback}</span>
                </p>
              ) : null}
            </div>
          </div>

          <dl className="mt-14 grid grid-cols-3 gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 text-center sm:p-6">
            {[
              { value: String(LEARN.length), label: 'Core topics' },
              { value: String(lifecycle.length), label: 'Lifecycle stages' },
              { value: String(scenarios.length), label: 'System designs' },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="text-3xl font-black text-teal-300 sm:text-4xl">{stat.value}</dd>
                <dd className="mt-1 text-[11px] font-semibold uppercase tracking-widest text-zinc-400 sm:text-xs">
                  {stat.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Problem */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="Why this book"
          title="Most AI projects stall after the prototype"
          body="Getting a model to answer a question is easy. Getting an AI system to work reliably for real users, on real data, inside a real business is the hard part. That is what this book is about."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {PROBLEMS.map((item) => (
            <div key={item.title} className="rounded-2xl border border-zinc-200 bg-zinc-50/60 p-6">
              <h3 className="text-lg font-bold text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* What you'll learn */}
      <section id="inside" className="scroll-mt-24 border-y border-zinc-100 bg-gradient-to-b from-teal-50/50 to-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
          <SectionHeading
            eyebrow="What you’ll learn"
            title="Go in depth on the building blocks"
            body="Every concept you need to design, deploy, and operate agentic AI systems."
          />
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LEARN.map(({ icon: Icon, title, body }) => (
              <div key={title} className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal-50 text-teal-700">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <div>
                  <h3 className="font-bold text-zinc-900">{title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">{body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lifecycle */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading
          eyebrow="The system-design lifecycle"
          title="From discovery to production, step by step"
          body="A repeatable framework you can apply to any AI system, and the same structure used in every scenario in the book."
        />
        <ol className="relative mx-auto mt-12 max-w-3xl space-y-4 before:absolute before:bottom-4 before:left-[1.2rem] before:top-4 before:w-px before:bg-teal-200">
          {lifecycle.map((stage, index) => (
            <li key={stage} className="relative flex gap-5">
              <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0d9488] font-mono text-sm font-bold text-white">
                {index + 1}
              </span>
              <div className="flex-1 rounded-2xl border border-zinc-200 bg-white px-5 py-4">
                <h3 className="font-bold text-zinc-900">{stage}</h3>
                {LIFECYCLE_DETAIL[stage] ? (
                  <p className="mt-1 text-sm leading-relaxed text-zinc-600">{LIFECYCLE_DETAIL[stage]}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Scenarios */}
      <section className="bg-[#050810] text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-300">Hands-on</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              {scenarios.length} scenario-based system designs
            </h2>
            <p className="mt-4 text-base leading-relaxed text-zinc-400">
              Apply every concept to real-world problems, walked through the full lifecycle.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {scenarios.map((scenario, index) => {
              const detail = SCENARIO_DETAIL[scenario];
              const Icon = detail?.icon ?? Bot;
              return (
                <div
                  key={scenario}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 transition hover:border-teal-400/40"
                >
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-500/15 text-teal-300">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="font-mono text-xs font-bold text-teal-300/70">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold leading-snug">{scenario}</h3>
                  {detail ? <p className="mt-2 text-sm leading-relaxed text-zinc-400">{detail.body}</p> : null}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Audience */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
        <SectionHeading eyebrow="Who it’s for" title="Built for people who ship AI" body={FDE_BOOK.audience} />
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AUDIENCE.map((item) => (
            <div key={item.title} className="rounded-2xl border border-zinc-200 p-6">
              <Users className="h-6 w-6 text-teal-600" aria-hidden />
              <h3 className="mt-4 font-bold text-zinc-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-600">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Formats */}
      {FDE_BOOK.pricing ? (
        <section className="border-y border-zinc-100 bg-zinc-50/70">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-8 sm:py-20 lg:px-12">
            <SectionHeading eyebrow="Get your copy" title="Choose your format" />
            <div className="mx-auto mt-12 grid max-w-3xl gap-5 sm:grid-cols-2">
              {[
                { label: 'Ebook', price: FDE_BOOK.pricing.ebook, note: 'Instant delivery to Kindle and the Kindle app.', featured: true },
                { label: 'Paperback', price: FDE_BOOK.pricing.paperback, note: 'Printed copy for your desk and your team.', featured: false },
              ].map((format) => (
                <div
                  key={format.label}
                  className={`flex flex-col rounded-3xl border bg-white p-7 shadow-sm ${
                    format.featured ? 'border-teal-300 ring-1 ring-teal-200' : 'border-zinc-200'
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-widest text-teal-700">{format.label}</p>
                  <p className="mt-2 text-4xl font-black text-zinc-900">{format.price}</p>
                  <p className="mt-2 text-sm text-zinc-600">{format.note}</p>
                  <ul className="mt-5 space-y-2 text-sm text-zinc-700">
                    {['All core topics', 'Full system-design lifecycle', `${scenarios.length} scenario-based designs`].map(
                      (feature) => (
                        <li key={feature} className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-teal-600" aria-hidden />
                          {feature}
                        </li>
                      ),
                    )}
                  </ul>
                  <a
                    {...AMAZON_LINK_PROPS}
                    className={`mt-7 inline-flex min-h-[48px] items-center justify-center rounded-full px-6 text-sm font-bold transition ${
                      format.featured
                        ? 'bg-[#0d9488] text-white hover:bg-teal-700'
                        : 'border border-zinc-300 text-zinc-800 hover:border-teal-400 hover:text-teal-800'
                    }`}
                  >
                    Get the {format.label.toLowerCase()} on Amazon
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* Author */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-8 sm:py-20">
        <div className="flex flex-col items-center gap-6 rounded-3xl border border-zinc-200 p-8 text-center sm:flex-row sm:text-left">
          <Image
            src="/drsk.png"
            alt="Dr. Sagar Khatri"
            width={112}
            height={112}
            className="h-28 w-28 shrink-0 rounded-full object-cover ring-4 ring-teal-50"
          />
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-teal-600">About the author</p>
            <h2 className="mt-2 text-2xl font-black text-zinc-900">Dr. Sagar Khatri</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600">
              Dr. SK designs and builds agentic AI systems, from RAG and multi-agent workflows to production
              architecture, and writes about AI careers and wellness.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-4 text-sm font-semibold sm:justify-start">
              <Link href="/about" className="text-teal-700 hover:text-teal-900">
                More about Dr. SK →
              </Link>
              <a
                href="https://www.amazon.com/author/sagar2025"
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-700 hover:text-teal-900"
              >
                Amazon author page →
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-4 pb-16 sm:px-8 sm:pb-20">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-10 divide-y divide-zinc-200 rounded-2xl border border-zinc-200">
          {FAQ.map((item) => (
            <details key={item.q} className="group px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-zinc-900">
                {item.q}
                <span className="text-xl leading-none text-teal-600 transition group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="relative overflow-hidden bg-[#050810] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_50%_100%,rgba(13,148,136,0.3),transparent_60%)]" />
        <div className="relative mx-auto max-w-3xl px-4 py-16 text-center sm:py-20">
          <h2 className="text-3xl font-black tracking-tight sm:text-4xl">{FDE_BOOK.tagline}</h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400">
            Start building AI systems that hold up in production.
          </p>
          <AmazonButton label="Get the book on Amazon" className="mt-8" />
        </div>
      </section>
    </main>
  );
}
