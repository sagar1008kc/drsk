import type { ReactNode } from 'react';
import Shell from '@/component/Shell';

export default function LegalPage({ title, updated, children }: { title: ReactNode; updated: ReactNode; children: ReactNode }) {
  return (
    <Shell tone="paper"><div className="page py-12 sm:py-16">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
      <p className="mt-4 max-w-3xl text-lg leading-relaxed text-ink-soft">{updated}</p>
      <article className="mt-10 max-w-3xl text-base leading-relaxed sm:text-lg [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-2 [&_h2]:mt-9 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_li]:mt-2 [&_p]:mt-3 [&_ul]:list-disc [&_ul]:pl-6">{children}</article>
    </div></Shell>
  );
}
