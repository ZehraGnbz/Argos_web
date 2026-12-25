import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // ASL-40 was renamed LidarGO; ASL20 is passive (hidden in products.ts). Keep old links and search results working.
    // Not permanent for ASL20: browsers do not cache a temporary redirect, so the page can come back later.
    return [
      { source: '/urunler/asl40', destination: '/urunler/lidargo', permanent: true },
      { source: '/urunler/asl20', destination: '/urunler/lidargo', permanent: false },
    ];
  },
  async headers() {
    // React needs eval() in development for debugging features; never allow it in production.
    const devEval = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '';
    const csp = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${devEval} https://www.googletagmanager.com https://www.google-analytics.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com",
      "frame-src 'self' https://www.google.com https://www.google.com.tr",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'self'",
      'upgrade-insecure-requests',
    ].join('; ');

    return [
      {
        source: '/:path*',
        headers: [
          { key: 'Content-Security-Policy', value: csp },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        ],
      },
    ];
  },
};

export default nextConfig;
