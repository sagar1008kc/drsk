import type { Metadata } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import './globals.css';
import { AMAZON, GITHUB, LINKEDIN, MEDIUM, TIKTOK, YOUTUBE } from '@/lib/links';
import { SITE_URL } from '@/lib/site-url';

const sans = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

const title = 'SK Creation';
const description = 'Books and portfolio of Dr. SK, AI engineer and author.';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: [{ url: '/logo.png', type: 'image/png' }], shortcut: '/logo.png', apple: '/logo.png' },
  title: { default: title, template: '%s | SK Creation' },
  description,
  keywords: ['SK Creation', 'Dr. SK', 'AI Engineer'],
  authors: [{ name: 'Dr. SK' }],
  creator: 'Dr. SK',
  publisher: 'SK Creation',
  openGraph: { type: 'website', title, description, siteName: 'SK Creation', locale: 'en_US', images: [{ url: '/share-books.png', width: 1200, height: 630, alt: 'SK Creation: Learn. Build. Share.' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/share-books.png'] },
};

const schema = [
  { '@context': 'https://schema.org', '@type': 'Person', name: 'Dr. SK', alternateName: ['Dr SK', 'Dr. SK Author'], url: `${SITE_URL}/portfolio`, image: `${SITE_URL}/drsk.png`, jobTitle: 'Sr. AI Engineer', sameAs: [...AMAZON, MEDIUM, LINKEDIN, GITHUB, YOUTUBE, TIKTOK] },
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'SK Creation', url: SITE_URL, logo: `${SITE_URL}/logo.png` },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="font-sans">
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
