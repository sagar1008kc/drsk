'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BookMarked,
  BookOpen,
  Bot,
  Calculator,
  Cloud,
  Code2,
  Cpu,
  GraduationCap,
  Headset,
  Landmark,
  Library,
  Mic,
  PenLine,
  Rocket,
  ScrollText,
  ShieldCheck,
  Sparkles,
  UserRound,
  type LucideIcon,
} from 'lucide-react';
import AiHeroDiagram from '@/component/shared/AiHeroDiagram';

const stayConnectedLinks: {
  label: string;
  href: string;
  note: string;
  tag: string;
  cta: string;
  Icon: LucideIcon;
}[] = [
  {
    label: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/drskofficial',
    note: 'Background, roles, and professional updates.',
    tag: 'LinkedIn',
    cta: 'Open profile',
    Icon: UserRound,
  },
  {
    label: 'Read Medium',
    href: 'https://medium.com/@drskauthor',
    note: 'Articles and essays on AI and work.',
    tag: 'Medium',
    cta: 'Read Medium',
    Icon: PenLine,
  },
  {
    label: 'Read Books',
    href: 'https://www.amazon.com/author/drsk1',
    note: 'Amazon author page — Dr. SK',
    tag: 'Amazon',
    cta: 'Read books',
    Icon: BookMarked,
  },
  {
    label: 'Read Books',
    href: 'https://www.amazon.com/author/sagar2025',
    note: 'Amazon author page — Sagar Khatri',
    tag: 'Amazon',
    cta: 'Read books',
    Icon: Library,
  },
];

const experience: {
  role: string;
  org: string;
  loc: string;
  dates: string;
  current: boolean;
  Icon: LucideIcon;
}[] = [
  {
    role: 'Sr. AI Engineer',
    org: 'Global Leading AI Software Company',
    loc: 'USA · On-site',
    dates: 'Oct 2026 – Present',
    current: true,
    Icon: Bot,
  },
  {
    role: 'Software Engineer',
    org: 'Fortune Top 25, Fortune Global 50 Company',
    loc: 'USA · On-site',
    dates: 'May 2019 – Oct 2026',
    current: false,
    Icon: Code2,
  },
  {
    role: 'Founder & Principal AI Engineer',
    org: 'SK Creation · Self-employed-Personal Project',
    loc: 'United States · Remote',
    dates: 'Jan 2024 – Oct 2026',
    current: false,
    Icon: Rocket,
  },
  {
    role: 'IT Support Specialist',
    org: 'Experimax · Full-time',
    loc: 'USA · On-site',
    dates: 'Feb 2016 – Jan 2019',
    current: false,
    Icon: Headset,
  },
  {
    role: 'Section Officer',
    org: 'Government of Nepal',
    loc: 'Nepal',
    dates: 'May 2011 – Jun 2014',
    current: false,
    Icon: Landmark,
  },
  {
    role: 'Lead Trainer | Motivational Speaker',
    org: 'Self-employed',
    loc: 'Nepal',
    dates: 'Jul 2009 – May 2014',
    current: false,
    Icon: Mic,
  },
  {
    role: 'Guest Lecturer',
    org: 'Gyan Deep College',
    loc: 'Nepal',
    dates: 'Mar 2012 – Sep 2013',
    current: false,
    Icon: BookOpen,
  },
  {
    role: 'Mathematics Teacher',
    org: 'Janata Higher Secondary School',
    loc: 'Nepal',
    dates: 'Aug 2008 – Mar 2011',
    current: false,
    Icon: Calculator,
  },
];

const education = [
  {
    degree: 'DBA - Information Systems & Enterprise Resource Management',
    school: 'California Intercontinental University',
    label: 'Doctorate',
    Icon: GraduationCap,
  },
  {
    degree: "Master's in Management",
    school: 'Tribhuvan University, Nepal',
    label: "Master's",
    Icon: ScrollText,
  },
  {
    degree: "Bachelor's in Mathematics",
    school: 'Tribhuvan University, Nepal',
    label: "Bachelor's",
    Icon: Calculator,
  },
  {
    degree: 'Associate of Science in Computer Science',
    school: 'Houston Community College, Houston, TX',
    label: 'Associate',
    Icon: Cpu,
  },
];

const certifications = [
  { name: 'Certified AI Scientist', icon: '/CAIS.png', featured: true, Icon: Sparkles },
  { name: 'Certified Mental Health First Aider', icon: '/MHFA.png', featured: false, Icon: ShieldCheck },
  { name: 'Google Cloud Architect', icon: '/googleIcon.png', featured: false, Icon: Cloud },
  { name: 'Azure Developer', icon: '/developerIcon.png', featured: false, Icon: Cloud },
  { name: 'Azure DevOps Engineer', icon: '/devOpsIcon.jpg', featured: false, Icon: Cpu },
  { name: 'CompTIA Security+', icon: '/securityIcon.png', featured: false, Icon: ShieldCheck },
  { name: 'CompTIA CySA+', icon: '/cysaIcon.png', featured: false, Icon: ShieldCheck },
  { name: 'CompTIA Security Analyst Professional', icon: '/csapIcon.png', featured: false, Icon: Award },
];

function safeExternalHref(href: string) {
  if (!href) return '#';
  if (href.startsWith('http://') || href.startsWith('https://')) return href;
  return `https://${href}`;
}

function SectionKicker({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-teal-500/40 bg-teal-500/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-widest text-teal-300 sm:text-xs">
      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-400" aria-hidden />
      {children}
    </span>
  );
}

function HoloCorners() {
  return (
    <>
      <span className="pointer-events-none absolute left-2.5 top-2.5 h-2.5 w-2.5 border-l border-t border-teal-300/80 opacity-70 transition group-hover:opacity-100" />
      <span className="pointer-events-none absolute right-2.5 top-2.5 h-2.5 w-2.5 border-r border-t border-cyan-300/70 opacity-70 transition group-hover:opacity-100" />
      <span className="pointer-events-none absolute bottom-2.5 left-2.5 h-2.5 w-2.5 border-b border-l border-teal-300/70 opacity-70 transition group-hover:opacity-100" />
      <span className="pointer-events-none absolute bottom-2.5 right-2.5 h-2.5 w-2.5 border-b border-r border-cyan-300/80 opacity-70 transition group-hover:opacity-100" />
    </>
  );
}

function DarkBand({
  id,
  labelledBy,
  kicker,
  title,
  description,
  glow,
  children,
}: {
  id: string;
  labelledBy: string;
  kicker: string;
  title: string;
  description: string;
  glow: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="relative isolate scroll-mt-24 overflow-hidden border-b border-teal-500/20 bg-[#070b14] py-14 text-zinc-100 sm:py-16 md:py-20"
    >
      <div className={`pointer-events-none absolute inset-0 z-0 ${glow}`} />
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(20,184,166,0.14) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.14) 1px, transparent 1px)',
          backgroundSize: '52px 52px',
        }}
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-3xl text-center"
        >
          <SectionKicker>{kicker}</SectionKicker>
          <h2
            id={labelledBy}
            className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-[2.75rem]"
          >
            {title}
          </h2>
          <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">{description}</p>
        </motion.div>
        <div className="mt-10 sm:mt-12">{children}</div>
      </div>
    </section>
  );
}

function ExperienceSection() {
  const current = experience.find((item) => item.current);
  const prior = experience.filter((item) => !item.current);
  const CurrentIcon = current?.Icon;

  return (
    <DarkBand
      id="experience"
      labelledBy="experience-heading"
      kicker="Roles"
      title="Experience"
      description="Current role first, then the path from teaching and public service to production AI engineering."
      glow="bg-[radial-gradient(ellipse_60%_45%_at_80%_0%,rgba(13,148,136,0.16),transparent_55%),radial-gradient(ellipse_40%_35%_at_0%_70%,rgba(99,102,241,0.1),transparent_50%)]"
    >
      {current && CurrentIcon ? (
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45 }}
          className="group relative overflow-hidden rounded-2xl border border-teal-400/40 bg-gradient-to-br from-teal-500/16 via-white/[0.04] to-cyan-500/10 p-6 shadow-[0_18px_48px_rgba(13,148,136,0.16)] sm:p-8"
        >
          <HoloCorners />
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex min-w-0 items-start gap-4">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-teal-300/60 bg-teal-500/20 text-teal-100 shadow-[0_0_22px_rgba(13,148,136,0.4)]">
                <CurrentIcon className="h-6 w-6" aria-hidden />
              </span>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    {current.role}
                  </h3>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-400/45 bg-teal-500/20 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-teal-100">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-teal-300" />
                    Present
                  </span>
                </div>
                <p className="mt-2 text-base font-medium text-zinc-200 sm:text-lg">{current.org}</p>
                <p className="mt-1 text-sm text-zinc-400 sm:text-base">{current.loc}</p>
              </div>
            </div>
            <span className="shrink-0 self-start rounded-full border border-teal-400/35 bg-teal-500/15 px-3.5 py-1.5 text-sm font-semibold text-teal-50">
              {current.dates}
            </span>
          </div>
        </motion.article>
      ) : null}

      <ol className="mt-5 grid gap-4 sm:mt-6 md:grid-cols-2">
        {prior.map((item, i) => {
          const Icon = item.Icon;
          return (
            <motion.li
              key={`${item.role}-${item.org}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.36, delay: i * 0.04 }}
            >
              <article className="flex h-full min-h-[9.5rem] flex-col rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-teal-400/35 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-black/30 text-zinc-300">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs font-medium text-zinc-300 sm:text-sm">
                    {item.dates}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {item.role}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-zinc-300 sm:text-base">{item.org}</p>
                <p className="mt-1 text-sm text-zinc-500">{item.loc}</p>
              </article>
            </motion.li>
          );
        })}
      </ol>
    </DarkBand>
  );
}

function EducationSection() {
  return (
    <DarkBand
      id="education"
      labelledBy="education-heading"
      kicker="Degrees"
      title="Education"
      description="Mathematics, management, computer science, and a doctorate in information systems."
      glow="bg-[radial-gradient(ellipse_55%_40%_at_12%_0%,rgba(34,211,238,0.12),transparent_55%),radial-gradient(ellipse_40%_35%_at_90%_80%,rgba(13,148,136,0.1),transparent_50%)]"
    >
      <div className="grid gap-4 md:grid-cols-2">
        {education.map((item, i) => {
          const Icon = item.Icon;
          const featured = i === 0;
          return (
            <motion.article
              key={item.degree}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.38, delay: i * 0.06 }}
              className={`relative overflow-hidden rounded-2xl border p-6 sm:p-7 ${
                featured
                  ? 'border-cyan-400/40 bg-gradient-to-br from-cyan-500/12 via-white/[0.04] to-teal-500/10'
                  : 'border-white/10 bg-white/[0.03] hover:border-cyan-400/30'
              }`}
            >
              {featured ? <HoloCorners /> : null}
              <div className="flex items-start gap-4">
                <span
                  className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border ${
                    featured
                      ? 'border-cyan-300/50 bg-cyan-500/15 text-cyan-100'
                      : 'border-white/12 bg-black/30 text-cyan-200'
                  }`}
                >
                  <Icon className="h-6 w-6" aria-hidden />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="inline-block rounded-full border border-white/12 bg-black/30 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-cyan-200">
                    {item.label}
                  </span>
                  <h3 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                    {item.degree}
                  </h3>
                  <p className="mt-2 text-sm text-zinc-400 sm:text-base">{item.school}</p>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>
    </DarkBand>
  );
}

function CertificationsSection() {
  return (
    <DarkBand
      id="certifications"
      labelledBy="certifications-heading"
      kicker="Credentials"
      title="Certifications"
      description="AI science, cloud architecture, security, and mental-health first aid."
      glow="bg-[radial-gradient(ellipse_50%_40%_at_80%_0%,rgba(251,191,36,0.08),transparent_50%),radial-gradient(ellipse_45%_40%_at_10%_80%,rgba(13,148,136,0.12),transparent_50%)]"
    >
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {certifications.map((cert, i) => (
          <motion.article
            key={cert.name}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: 0.32, delay: i * 0.04 }}
            className={`group relative flex flex-col items-center overflow-hidden rounded-2xl border p-5 text-center sm:p-6 ${
              cert.featured
                ? 'border-teal-400/45 bg-teal-500/10 shadow-[0_0_28px_rgba(13,148,136,0.16)]'
                : 'border-white/10 bg-white/[0.03] hover:border-teal-400/35'
            }`}
          >
            {cert.featured ? <HoloCorners /> : null}
            <div
              className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-2xl border bg-black/30 shadow-inner ${
                cert.featured ? 'border-teal-400/40' : 'border-white/10'
              }`}
            >
              <Image src={cert.icon} alt="" width={52} height={52} className="object-contain" />
            </div>
            <h3 className="mt-4 text-sm font-semibold leading-snug text-white sm:text-base">
              {cert.name}
            </h3>
            {cert.featured ? (
              <span className="mt-2 text-xs font-semibold uppercase tracking-[0.14em] text-teal-300">
                Featured
              </span>
            ) : null}
          </motion.article>
        ))}
      </div>
    </DarkBand>
  );
}

export default function PortfolioCredentialsSection() {
  return (
    <>
      <ExperienceSection />
      <EducationSection />
      <CertificationsSection />
    </>
  );
}

export function PortfolioStayConnectedSection() {
  return (
    <section
      id="stay-connected"
      aria-labelledby="stay-connected-heading"
      className="relative isolate scroll-mt-24 overflow-hidden border-b border-teal-500/20 bg-[#050810] py-14 text-zinc-100 sm:py-16 md:py-20"
    >
      <div className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_70%_50%_at_12%_0%,rgba(13,148,136,0.18),transparent_55%),radial-gradient(ellipse_50%_40%_at_90%_80%,rgba(56,189,248,0.1),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 z-0 opacity-45">
        <AiHeroDiagram theme="brand" idPrefix="stay-connected" />
      </div>
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.22]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(13,148,136,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(13,148,136,0.16) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8 md:px-10 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <SectionKicker>Connect</SectionKicker>
          <h2
            id="stay-connected-heading"
            className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl md:text-4xl"
          >
            Stay{' '}
            <span className="bg-gradient-to-r from-teal-300 via-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Connected
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            LinkedIn, writing, and books — two Amazon author pages.
          </p>
        </motion.div>

        <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {stayConnectedLinks.map((item) => {
            const Icon = item.Icon;
            return (
              <motion.li
                key={item.href}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4 }}
              >
                <a
                  href={safeExternalHref(item.href)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative flex min-h-[11.5rem] flex-col overflow-hidden rounded-2xl border border-teal-500/25 bg-white/[0.03] p-5 shadow-[0_0_0_1px_rgba(13,148,136,0.08)] backdrop-blur-md transition hover:-translate-y-0.5 hover:border-teal-400/50 hover:bg-teal-500/[0.07] hover:shadow-[0_16px_48px_rgba(13,148,136,0.18)]"
                >
                  <HoloCorners />
                  <div className="flex items-start justify-between gap-2">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-teal-400/30 bg-teal-500/10 text-teal-300 shadow-[0_0_18px_rgba(13,148,136,0.25)]">
                      <Icon className="h-5 w-5" aria-hidden />
                    </span>
                    <span className="rounded-full border border-white/10 bg-black/30 px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-teal-200/80">
                      {item.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-white">{item.label}</h3>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-zinc-400">{item.note}</p>
                  <span className="mt-3 inline-flex min-h-[44px] items-center gap-1.5 text-xs font-semibold text-teal-300">
                    {item.cta}
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </span>
                </a>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
