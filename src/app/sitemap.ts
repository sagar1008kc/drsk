import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  return [
    { url: SITE_URL, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${SITE_URL}/portfolio`, lastModified, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${SITE_URL}/contact`, lastModified, changeFrequency: 'yearly', priority: 0.7 },
    ...['privacy', 'terms', 'disclaimer'].map((p) => ({ url: `${SITE_URL}/${p}`, lastModified, changeFrequency: 'yearly' as const, priority: 0.2 })),
  ];
}
