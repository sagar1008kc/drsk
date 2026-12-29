/** @type {import('next').NextConfig} */
const scriptSrc = process.env.NODE_ENV === 'development' ? "'self' 'unsafe-inline' 'unsafe-eval'" : "'self' 'unsafe-inline'";

/** Pages of the former site. Not permanent, so that an address can be used again later. */
const OLD = {
  '/home': '/',
  '/home/:path*': '/',
  '/about': '/',
  '/services': '/',
  '/services/:path*': '/',
  '/resources': '/',
  '/resources/:path*': '/',
  '/project': '/portfolio#projects',
  '/project/:path*': '/portfolio#projects',
  '/portfolio/:path+': '/portfolio',
  '/books': '/',
  '/books/:path*': '/',
  '/contact': '/portfolio#contact',
  '/privacy': '/portfolio#contact',
  '/terms': '/portfolio#contact',
  '/disclaimer': '/portfolio#contact',
};

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  async redirects() {
    return Object.entries(OLD).map(([source, destination]) => ({ source, destination, permanent: false }));
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: `default-src 'self'; script-src ${scriptSrc}; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self' data:; connect-src 'self'; frame-ancestors 'self'; base-uri 'self'; form-action 'self'; object-src 'none'` },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
