import { type Metadata } from 'next';

import {
  SITE_AUTHOR,
  SITE_AUTHOR_FULL,
  SITE_DESCRIPTION,
  SITE_HANDLE,
  SITE_NAME,
  SITE_URL,
  TWITTER_HANDLE,
} from '@/libs/config/site';

export const defaultMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${SITE_AUTHOR} (${SITE_HANDLE}) | software engineer`,
  description: SITE_DESCRIPTION,
  keywords: [
    SITE_HANDLE,
    SITE_AUTHOR,
    SITE_AUTHOR_FULL,
    'ialdyksma.dev',
    'frontend development',
    'React',
    'TypeScript',
    'web development',
    'JavaScript',
    'software engineering',
    'tech blog',
    'web performance',
    'user experience',
    'frontend architecture',
    'Pintu',
  ],
  authors: [
    {
      name: SITE_AUTHOR,
      url: SITE_URL,
    },
  ],
  creator: SITE_AUTHOR,
  publisher: SITE_AUTHOR,
  openGraph: {
    title: `${SITE_AUTHOR} (${SITE_HANDLE}) | software engineer`,
    description: SITE_DESCRIPTION,
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: '/assets/images/og.png',
        width: 1200,
        height: 630,
        alt: `${SITE_AUTHOR} (${SITE_HANDLE}), software engineer`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_AUTHOR} (${SITE_HANDLE}) | software engineer`,
    description: SITE_DESCRIPTION,
    creator: TWITTER_HANDLE,
    site: TWITTER_HANDLE,
    images: ['/assets/images/og.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  category: 'technology',
  alternates: {
    canonical: SITE_URL,
    types: {
      'application/rss+xml': `${SITE_URL}/feed.xml`,
    },
  },
  verification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
    ? {
        google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
      }
    : undefined,
};
