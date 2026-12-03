/** @type {import('next').NextConfig} */

const nextConfig = {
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
        destination: '/#writing',
        permanent: true,
      },
      {
        source: '/blog/why-i-built-jobmetry',
        destination: '/#writing',
        permanent: false,
      },
      {
        source: '/blog/why-ask-to-ask',
        destination: '/blog/dont-ask-to-ask-just-ask',
        permanent: true,
      },
      {
        source: '/blog/my-experience-as-frontend-engineer-in-crypto',
        destination: '/blog/working-frontend-in-crypto',
        permanent: true,
      },
      {
        source: '/blog/how-we-keep-crypto-apps-fast-under-high-frequency-updates',
        destination: '/blog/keep-crypto-apps-fast-real-time',
        permanent: true,
      },
      {
        source: '/blog/what-ive-learned-about-under-vs-over-engineering',
        destination: '/blog/under-engineered-notification-system',
        permanent: true,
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
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'supabase.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'ialdyksma.dev',
      },
      {
        protocol: 'https',
        hostname: 'www.ialdyksma.dev',
      },
      {
        protocol: 'https',
        hostname: 'cdn-images-1.medium.com',
      },
      {
        protocol: 'https',
        hostname: 'deifkwefumgah.cloudfront.net',
      },
    ],
  },
};

export default nextConfig;
