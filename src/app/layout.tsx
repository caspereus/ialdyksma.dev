import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import type { Metadata, Viewport } from 'next';
import React from 'react';

import BaseLayout from '@/libs/components/Layout/BaseLayout';
import { SITE_URL } from '@/libs/config/site';
import { averiaSerifLibre, geistSans } from '@/libs/fonts';
import { cn } from '@/libs/utils/utils';

import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    shortcut: '/assets/favicon.ico',
    apple: '/assets/images/icon.png',
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#121212',
};

type Props = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Props) {
  return (
    <html
      suppressHydrationWarning
      lang="en"
      className={cn('dark', geistSans.variable, averiaSerifLibre.variable)}
    >
      <body className={cn('font-sans antialiased', geistSans.className)} suppressHydrationWarning>
        <BaseLayout>{children}</BaseLayout>
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
