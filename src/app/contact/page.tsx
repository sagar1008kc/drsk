import Link from 'next/link';
import ContactForm from '@/component/ContactForm';
import Shell from '@/component/Shell';
import { EMAIL } from '@/lib/links';
import { createPageMetadata } from '@/lib/site-url';

export const viewport = { themeColor: '#0f1217' };
export const metadata = createPageMetadata({ path: '/contact', title: 'Contact', description: 'Write to Dr. SK about a role, a project or a book.' });

export default function ContactPage() {
  return (
    <Shell tone="night">
      <div className="grid-lines flex-1">
        <div className="page grid gap-x-16 gap-y-10 py-10 sm:py-16 lg:grid-cols-2 lg:py-24">
          <section>
            <h1 className="font-mono text-[2.5rem] font-extrabold leading-none tracking-[-0.05em] sm:text-7xl">Contact</h1>
            <p className="mt-5 max-w-md text-lg leading-relaxed text-night-soft sm:mt-7 sm:text-xl">Write about a role, a project or a book. You usually get a reply within one or two business days.</p>
            <a href={`mailto:${EMAIL}`} className="mt-4 inline-flex min-h-12 items-center text-lg font-semibold text-amber underline underline-offset-8 sm:text-xl">{EMAIL}</a>
          </section>
          <div>
            <ContactForm />
            <p className="mt-6 text-base text-night-soft">How your data is used: <Link href="/privacy" className="underline underline-offset-4 hover:text-amber">Privacy</Link></p>
          </div>
        </div>
      </div>
    </Shell>
  );
}
