import type { Metadata, Viewport } from 'next';
import { Schibsted_Grotesk } from 'next/font/google';
import './globals.css';
import Footer from '@/component/Footer';
import Header from '@/component/Header';
import { AMAZON, GITHUB, LINKEDIN, MEDIUM, TIKTOK, YOUTUBE } from '@/lib/links';
import { SITE_URL } from '@/lib/site-url';

const sans = Schibsted_Grotesk({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

const title = 'SK Creation';
const description = 'An independent studio that builds software for clear decisions. Founded by Sagar Khatri (Dr. SK), AI engineer and author.';

export const viewport: Viewport = { themeColor: '#054c4d' };
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: [{ url: '/logo.png', type: 'image/png' }], shortcut: '/logo.png', apple: '/logo.png' },
  title: { default: title, template: '%s | SK Creation' },
  description,
  keywords: ['SK Creation', 'Dr. SK', 'Sagar Khatri', 'AI Engineer'],
  authors: [{ name: 'Dr. SK' }],
  creator: 'Dr. SK',
  publisher: 'SK Creation',
  openGraph: { type: 'website', title, description, siteName: 'SK Creation', locale: 'en_US', images: [{ url: '/drsk.png', width: 1536, height: 1024, alt: 'Sagar Khatri, founder of SK Creation' }] },
  twitter: { card: 'summary_large_image', title, description, images: ['/drsk.png'] },
};

const schema = [
  { '@context': 'https://schema.org', '@type': 'Person', name: 'Dr. SK', alternateName: ['Dr SK', 'Dr. SK Author', 'Sagar Khatri'], url: `${SITE_URL}/portfolio`, image: `${SITE_URL}/drsk.png`, jobTitle: 'AI Engineer', sameAs: [...AMAZON, MEDIUM, LINKEDIN, GITHUB, YOUTUBE, TIKTOK] },
  { '@context': 'https://schema.org', '@type': 'Organization', name: 'SK Creation', url: SITE_URL, logo: `${SITE_URL}/logo.png` },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable}>
      <body className="flex min-h-dvh flex-col font-sans">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-white focus:p-3">Skip to content</a>
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
