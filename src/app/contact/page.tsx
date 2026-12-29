import ContactForm from '@/component/ContactForm';
import { EMAIL } from '@/lib/links';
import { createPageMetadata } from '@/lib/site-url';

export const metadata = createPageMetadata({ path: '/contact', title: 'Contact', description: 'Write to SK Creation about a product, a project or a role.' });

export default function ContactPage() {
  return (
    <div className="grid min-h-full lg:min-h-[calc(100svh-4rem)] lg:grid-cols-2">
      <section className="bg-field text-white">
        <div className="page py-12 sm:py-16 lg:ml-auto lg:mr-0 lg:max-w-[44rem] lg:py-24 lg:pr-16">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">Write to us</h1>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-white/90 sm:mt-6 sm:text-xl">About a product, a project or a role. We usually reply within one or two business days.</p>
          <a href={`mailto:${EMAIL}`} className="mt-5 inline-flex min-h-12 items-center text-lg font-semibold underline underline-offset-8 sm:text-xl">{EMAIL}</a>
        </div>
      </section>
      <div className="page py-10 sm:py-16 lg:mx-0 lg:max-w-[44rem] lg:py-24 lg:pl-16"><ContactForm /></div>
    </div>
  );
}
