import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import React from 'react';

import { CustomCursor } from '@/components/custom-cursor';
import { averiaSerifLibre, geistSans } from '@/lib/fonts';
import { SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

import '@/app/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [
      { url: '/assets/favicon.ico', sizes: '48x48' },
      { url: '/assets/images/icon.png', sizes: '512x512', type: 'image/png' },
    ],
    shortcut: '/assets/favicon.ico',
    apple: '/assets/images/icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#ffffff' },
    { media: '(prefers-color-scheme: dark)', color: '#121212' },
  ],
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn(geistSans.variable, averiaSerifLibre.variable)}
    >
      <body className={cn('font-sans antialiased', geistSans.className)} suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-lg focus:ring-2 focus:ring-ring focus:ring-offset-2"
        >
          Skip to main content
        </a>
        <main id="main-content" className="min-w-0" tabIndex={-1}>
          {children}
        </main>
        <CustomCursor />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
