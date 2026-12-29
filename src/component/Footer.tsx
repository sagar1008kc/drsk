import Link from 'next/link';
import { EMAIL, GITHUB, LINKEDIN, MEDIUM } from '@/lib/links';

const link = 'inline-flex min-h-11 items-center underline-offset-4 hover:underline';

export default function Footer() {
  return (
    <footer className="no-print border-t border-rule">
      <div className="page flex flex-col gap-x-10 gap-y-2 py-8 text-[0.9375rem] text-ink-soft md:flex-row md:items-center md:justify-between">
        <p>© {new Date().getFullYear()} SK Creation, part of SMIND BUSINESS LLC</p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6">
          <a href={`mailto:${EMAIL}`} className={link}>{EMAIL}</a>
          <a href={LINKEDIN} target="_blank" rel="noopener" className={link}>LinkedIn</a>
          <a href={GITHUB} target="_blank" rel="noopener" className={link}>GitHub</a>
          <a href={MEDIUM} target="_blank" rel="noopener" className={link}>Medium</a>
          <Link href="/privacy" className={link}>Privacy</Link>
          <Link href="/terms" className={link}>Terms</Link>
        </nav>
      </div>
    </footer>
  );
}
