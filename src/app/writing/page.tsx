import { type Metadata } from 'next';
import Link from 'next/link';
import { Suspense } from 'react';

import { columnClassName } from '@/components/list';
import { TextLink } from '@/components/text-link';
import { FilteredWritingList, WritingList } from '@/components/writing-list';
import { generateMetadata } from '@/lib/metadata';
import { getBlogPosts } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = generateMetadata({
  title: 'Writing | ialdyksma.dev',
  description: 'Posts by Aldy Kusuma on software engineering, AI, performance and careers.',
  alternates: { canonical: `${SITE_URL}/writing` },
});

export default function WritingPage() {
  // Only what the list shows, so the post bodies stay out of the browser
  const posts = getBlogPosts().map(
    ({ slug, metadata: { title, publishedAt, topics, new: isNew } }) => ({
      slug,
      title,
      publishedAt,
      topics,
      isNew: isNew === 'true',
    }),
  );

  return (
    <div
      className={cn(
        columnClassName,
        'min-h-screen pt-16 pb-10 text-neutral-600 dark:text-neutral-400 sm:pt-28',
      )}
    >
      <header className="mb-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <Link
            href="/"
            className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Aldy Kusuma
          </Link>
        </nav>
        <h1 className="text-2xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl">
          Writing
        </h1>
        <p className="mt-4 leading-[1.75]">
          Notes on building software and what I learn doing it. You can also follow along by{' '}
          <TextLink href="/feed.xml">RSS</TextLink>.
        </p>
      </header>

      {/* The page is static, so the HTML contains the unfiltered list */}
      <Suspense fallback={<WritingList posts={posts} />}>
        <FilteredWritingList posts={posts} />
      </Suspense>
    </div>
  );
}
