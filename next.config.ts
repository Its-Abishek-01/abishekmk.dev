import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // A stray package-lock.json lives one folder up (D:\dev_abishek); pin the project root.
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  // contact.sh is a "file" inside the portfolio, but Googlebot requested it as a URL.
  async redirects() {
    return [{ source: '/contact.sh', destination: '/portfolio', permanent: true }];
  },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
      ],
    }];
  },
};

export default nextConfig;
