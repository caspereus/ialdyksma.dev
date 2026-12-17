'use client';

import { format } from 'date-fns';
import Link from 'next/link';
import { type ReactNode } from 'react';

import { BlogPostList } from '@/components/blog/post-list';
import { BlogPostPreviewRail } from '@/components/blog/post-preview-rail';
import { NewMark } from '@/components/new-mark';
import { type MDXPost } from '@/lib/blog';
import { cn } from '@/lib/utils';

export interface BlogPostAuthor {
  name: string;
  website: string;
  websiteName: string;
  image: string;
}

export interface BlogPostLayoutProps {
  className?: string;
  title: string;
  author: BlogPostAuthor;
  image?: string;
  pubDate: Date | string;
  description?: string;
  content?: string;
  relatedPosts?: MDXPost[];
  isNew?: boolean;
  children: ReactNode;
}

export function BlogPostLayout({
  className,
  title,
  pubDate,
  content,
  relatedPosts,
  isNew,
  children,
}: BlogPostLayoutProps) {
  const publishedDate = typeof pubDate === 'string' ? new Date(pubDate) : pubDate;

  return (
    <section className={cn('relative', className)}>
      {content ? <BlogPostPreviewRail content={content} /> : null}

      <header className="mb-12 sm:mb-14">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <Link href="/" className="text-neutral-600 transition-colors hover:text-neutral-900">
            Aldy Kusuma
          </Link>
        </nav>
        <h1 className="text-2xl font-medium leading-snug tracking-tight text-neutral-900 sm:text-3xl">
          {title}
        </h1>
        <div className="mt-4 flex items-center gap-3">
          <time
            dateTime={publishedDate.toISOString()}
            className="text-[15px] leading-[1.75] text-neutral-600 sm:text-base"
          >
            {format(publishedDate, 'MMMM d, yyyy')}
          </time>
          {isNew && <NewMark className="-my-1" />}
        </div>
      </header>

      <div>{children}</div>

      {relatedPosts && relatedPosts.length > 0 && (
        <section aria-labelledby="related-posts-heading" className="mt-14 space-y-5 sm:mt-16">
          <p
            id="related-posts-heading"
            className="text-[15px] leading-[1.75] text-neutral-900 sm:text-base"
          >
            More writing:
          </p>
          <BlogPostList posts={relatedPosts} />
        </section>
      )}
    </section>
  );
}
