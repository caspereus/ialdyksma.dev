import { type Metadata } from 'next';
import Link from 'next/link';
import React from 'react';

import { generateMetadata as buildMetadata } from '@/lib/metadata';

export const metadata: Metadata = buildMetadata({
  title: 'Page not found | ialdyksma.dev',
  description: 'The page you are looking for does not exist or has been moved.',
  alternates: { canonical: null },
  robots: {
    index: false,
    follow: true,
  },
});

export default function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 py-16 sm:py-20 md:py-24">
      <h1 className="text-[15px] font-normal leading-[1.75] text-neutral-200 sm:text-base">
        Page not found
      </h1>
      <p className="mt-4 text-[15px] leading-[1.75] text-neutral-400 sm:text-base">
        This page does not exist or has been moved.
      </p>
      <p className="mt-8 text-[15px] leading-[1.75] text-neutral-400 sm:text-base">
        <Link
          href="/"
          className="text-neutral-200 underline decoration-neutral-200 underline-offset-[5px] transition-colors hover:text-white hover:decoration-white"
        >
          Back home
        </Link>
      </p>
    </div>
  );
}
