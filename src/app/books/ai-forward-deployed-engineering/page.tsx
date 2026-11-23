import type { Metadata } from 'next';
import FdeBookLanding from '@/component/books/FdeBookLanding';
import { FDE_BOOK, FDE_BOOK_HREF, FDE_BOOK_PAGE } from '@/lib/featured-books';
import { SITE_URL, createPageMetadata } from '@/lib/site-url';

export const metadata: Metadata = createPageMetadata({
  path: FDE_BOOK_PAGE,
  title: 'AI Forward Deployed Engineering — Fundamentals & System Design',
  description:
    'A practical guide by Dr. Sagar Khatri to designing, deploying, and operating production-ready AI systems: agents, RAG, MCP, A2A, guardrails, evaluation, and five scenario-based system designs.',
  ogImage: '/fde-book.png',
});

function toPrice(value: string | undefined) {
  return value?.replace(/[^0-9.]/g, '');
}

const author = {
  '@type': 'Person',
  name: 'Sagar Khatri',
  alternateName: 'Dr. SK',
  url: SITE_URL,
};

const bookSchema = {
  '@context': 'https://schema.org',
  '@type': 'Book',
  name: `${FDE_BOOK.title}: Fundamentals & System Design`,
  description: FDE_BOOK.body,
  image: `${SITE_URL}${FDE_BOOK.image}`,
  url: `${SITE_URL}${FDE_BOOK_PAGE}`,
  inLanguage: 'en',
  author,
  about: FDE_BOOK.topics,
  audience: { '@type': 'Audience', audienceType: 'AI engineers, software engineers, system architects' },
  workExample: [
    { format: 'https://schema.org/EBook', price: toPrice(FDE_BOOK.pricing?.ebook) },
    { format: 'https://schema.org/Paperback', price: toPrice(FDE_BOOK.pricing?.paperback) },
  ]
    .filter((edition) => edition.price)
    .map((edition) => ({
      '@type': 'Book',
      bookFormat: edition.format,
      author,
      offers: {
        '@type': 'Offer',
        price: edition.price,
        priceCurrency: 'USD',
        availability: 'https://schema.org/InStock',
        url: FDE_BOOK_HREF,
      },
    })),
};

export default function FdeBookPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(bookSchema) }}
      />
      <FdeBookLanding />
    </>
  );
}
