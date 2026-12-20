/** @type {import('next').NextConfig} */

// Next.js injects inline scripts and styles into static pages, so those two stay
// 'unsafe-inline'. A nonce would force every page to render on each request.
const isDev = process.env.NODE_ENV === 'development';

const contentSecurityPolicy = [
  "default-src 'self'",
  // Vercel's analytics scripts come from this domain in production, and from theirs only in dev
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval' https://va.vercel-scripts.com" : ''}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://res.cloudinary.com/dq41ipmyc/",
  "font-src 'self'",
  `connect-src 'self'${isDev ? ' ws:' : ''} https://vitals.vercel-insights.com`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "script-src-attr 'none'",
].join('; ');

const securityHeaders = [
  { key: 'Content-Security-Policy', value: contentSecurityPolicy },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig = {
  // TypeScript 7 has no programmatic API, so the build runs its command line tool
  experimental: {
    useTypeScriptCli: true,
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  transpilePackages: ['geist'],
  reactStrictMode: false,
  agentRules: false,
  async redirects() {
    return [
      {
        source: '/books',
        destination: '/',
        permanent: false,
      },
      {
        source: '/books/:slug',
        destination: '/',
        permanent: false,
      },
      {
        source: '/book-notes/:slug*',
        destination: '/',
        permanent: false,
      },
      {
        source: '/bucket-list',
        destination: '/',
        permanent: false,
      },
      {
        source: '/rate-card',
        destination: '/',
        permanent: false,
      },
      {
        source: '/work',
        destination: '/',
        permanent: false,
      },
      {
        source: '/services',
        destination: '/',
        permanent: true,
      },
      {
        source: '/terms',
        destination: '/',
        permanent: true,
      },
      {
        source: '/blog',
        destination: '/writing',
        permanent: true,
      },
      {
        source: '/blog/why-i-built-jobmetry',
        destination: '/writing',
        permanent: false,
      },
      {
        source: '/blog/why-ask-to-ask',
        destination: '/writing',
        permanent: false,
      },
      {
        source: '/blog/dont-ask-to-ask-just-ask',
        destination: '/writing',
        permanent: false,
      },
      {
        source: '/blog/my-experience-as-frontend-engineer-in-crypto',
        destination: '/blog/product-engineer-vs-platform-engineer',
        permanent: true,
      },
      {
        source: '/blog/working-frontend-in-crypto',
        destination: '/blog/product-engineer-vs-platform-engineer',
        permanent: true,
      },
      {
        source: '/blog/how-we-keep-crypto-apps-fast-under-high-frequency-updates',
        destination: '/blog/keep-crypto-apps-fast-real-time',
        permanent: true,
      },
      {
        source: '/blog/what-ive-learned-about-under-vs-over-engineering',
        // The post it moved to has since been removed
        destination: '/writing',
        permanent: false,
      },
      {
        source: '/blog/reading-the-duolingo-handbook-as-a-software-engineer',
        destination: '/blog/duolingo-handbook-lessons',
        permanent: true,
      },
      {
        source: '/blog/when-code-is-cheap-engineers-need-to-go-deeper',
        destination: '/blog/built-ariva-in-a-weekend',
        permanent: true,
      },
      {
        source: '/blog/displaying-images-correctly-on-your-website',
        destination: '/blog/images-slowing-your-site',
        permanent: true,
      },
    ];
  },
  poweredByHeader: false,
  images: {
    // Only this site's Cloudinary account, so the image optimizer can't be used as an open proxy
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
        pathname: '/dq41ipmyc/**',
      },
    ],
  },
};

export default nextConfig;
