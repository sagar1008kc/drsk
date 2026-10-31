'use client';

import type { ReactNode } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import AboutHeroSection from '@/component/about/AboutHeroSection';
import HashScrollOnLoad from '@/component/home/HashScrollOnLoad';
import LearnAdaptLeadSection from '@/component/portfolio/LearnAdaptLeadSection';
import PortfolioCredentialsSection, {
  PortfolioStayConnectedSection,
} from '@/component/portfolio/PortfolioCredentialsSection';
import PortfolioFdeBookSection from '@/component/portfolio/PortfolioFdeBookSection';
import PortfolioFdeStackSection from '@/component/portfolio/PortfolioFdeStackSection';
import PortfolioLiveProjectsSection from '@/component/portfolio/PortfolioLiveProjectsSection';
import { FEATURED_BOOKS } from '@/lib/featured-books';
import {
  aboutBg,
  badgeClass,
  cardClass,
  container,
  glowBgLight,
  sectionBorder,
  sectionDesc,
  sectionPad,
} from '@/component/about/styles';

function safeExternalHref(href: string) {
  if (!href) return '#';
  if (href.startsWith('http://') || href.startsWith('https://')) return href;
  return `https://${href}`;
}

function AboutSection({
  id,
  children,
  className = '',
  altBg = false,
}: {
  id?: string;
  children: ReactNode;
  className?: string;
  altBg?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative overflow-hidden scroll-mt-24 ${sectionBorder} ${sectionPad} ${
        altBg ? 'bg-gradient-to-b from-violet-50/50 to-white' : 'bg-white'
      } ${className}`}
    >
      <div className={glowBgLight} />
      <div className="dot-pattern pointer-events-none absolute inset-0 opacity-40" />
      <div className={`${container} relative`}>{children}</div>
    </section>
  );
}

export default function AboutPageContent() {
  return (
    <main className={`min-h-screen ${aboutBg}`}>
      <HashScrollOnLoad />
      <PortfolioFdeBookSection />
      <AboutHeroSection />
      <PortfolioFdeStackSection />
      <PortfolioLiveProjectsSection />
      <PortfolioCredentialsSection />

      <AboutSection id="books" altBg>
        <div className="mx-auto max-w-2xl text-center">
          <span className={badgeClass}>Publications</span>
          <p className={sectionDesc}>FDE system design, AI career titles, and wellness collections on Amazon.</p>
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {FEATURED_BOOKS.map((book, index) => (
            <motion.a
              key={book.id}
              href={safeExternalHref(book.href)}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className={`${cardClass} flex flex-col transition hover:border-violet-300 hover:shadow-[0_12px_36px_rgba(139,92,246,0.12)] ${
                book.accent === 'indigo'
                  ? 'ring-1 ring-indigo-100'
                  : book.accent === 'amber'
                    ? 'ring-1 ring-amber-100'
                    : 'ring-1 ring-teal-100'
              }`}
            >
              <span className="mx-auto flex w-full max-w-[9.5rem] items-center justify-center">
                <Image
                  src={book.image}
                  alt={book.alt}
                  width={280}
                  height={360}
                  className="h-auto w-full object-contain"
                />
              </span>
              <span
                className={`mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider ${
                  book.accent === 'teal' ? 'text-teal-700' : 'text-violet-600'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden />
                {book.shortTitle}
              </span>
              <h3 className="mt-2 text-lg font-bold text-zinc-900">{book.title}</h3>
              {book.tagline ? (
                <p className="mt-2 text-sm font-semibold text-zinc-800">{book.tagline}</p>
              ) : null}
              <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-600">{book.body}</p>
              <span
                className={`mt-5 inline-flex text-sm font-semibold ${
                  book.accent === 'teal' ? 'text-teal-700' : 'text-violet-700'
                }`}
              >
                {book.cta} →
              </span>
            </motion.a>
          ))}
        </div>
      </AboutSection>

      <PortfolioStayConnectedSection />
      <LearnAdaptLeadSection />
    </main>
  );
}
