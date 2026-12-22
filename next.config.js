const contentSecurityPolicy = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://analytics.pzza.works",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https:",
  // The Reown AppKit wallet modal loads its typeface from fonts.reown.com.
  "font-src 'self' data: https://fonts.reown.com",
  "connect-src 'self' https: wss:",
  "frame-src 'self' https:",
  "worker-src 'self' blob:",
  "form-action 'self'",
  "upgrade-insecure-requests",
].join('; ');

const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-XSS-Protection', value: '1; mode=block' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
  turbopack: {
    root: __dirname,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'assets.coingecko.com',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
      },
    ],
  },
  // Turbopack disabled for build stability
  // turbopack: {},
  serverExternalPackages: [
    'pino-pretty',
    'lokijs',
    'encoding',
    '@react-native-async-storage/async-storage',
  ],
  // Legal pages are shared across pzzaworks projects and live on pzza.works.
  async redirects() {
    return [
      // The app moved from titandefi.org to titan.pzza.works; old links keep their path.
      {
        source: '/:path*',
        has: [{ type: 'host', value: '(?:www\\.)?titandefi\\.org' }],
        destination: 'https://titan.pzza.works/:path*',
        permanent: true,
      },
      { source: '/terms', destination: 'https://pzza.works/terms-conditions', permanent: true },
      { source: '/privacy', destination: 'https://pzza.works/privacy-policy', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },
};

module.exports = nextConfig;
