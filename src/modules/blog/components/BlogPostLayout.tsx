'use client';

import { format } from 'date-fns';
import { type ReactNode } from 'react';

import { cn } from '@/lib/utils';
import { BlogPostList } from '@/modules/blog/components/BlogPostListItem';
import { BlogPostPreviewRail } from '@/modules/blog/components/BlogPostPreviewRail';
import { type MDXPost } from '@/modules/blog/utils';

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
  children: ReactNode;
}

export function BlogPostLayout({
  className,
  title,
  pubDate,
  content,
  relatedPosts,
  children,
}: BlogPostLayoutProps) {
  const publishedDate = typeof pubDate === 'string' ? new Date(pubDate) : pubDate;

  return (
    <section className={cn('relative', className)}>
      {content ? <BlogPostPreviewRail content={content} /> : null}

      <header className="mb-12 sm:mb-14">
        <h1 className="text-2xl font-medium leading-snug tracking-tight text-white sm:text-3xl">
          {title}
        </h1>
        <time
          dateTime={publishedDate.toISOString()}
          className="mt-4 block text-[15px] leading-[1.75] text-neutral-400 sm:text-base"
        >
          {format(publishedDate, 'MMMM d, yyyy')}
        </time>
      </header>

      <div>{children}</div>

      {relatedPosts && relatedPosts.length > 0 && (
        <section aria-labelledby="related-posts-heading" className="mt-14 space-y-5 sm:mt-16">
          <p
            id="related-posts-heading"
            className="text-[15px] leading-[1.75] text-white sm:text-base"
          >
            More writing:
          </p>
          <BlogPostList posts={relatedPosts} />
        </section>
      )}
    </section>
  );
}
