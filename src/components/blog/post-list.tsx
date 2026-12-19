'use client';

import Link from 'next/link';

import { type MDXPost } from '@/lib/blog';
import { cn } from '@/lib/utils';

export const blogPostTitleClassName = cn(
  'text-neutral-900 dark:text-neutral-100 underline decoration-neutral-900 dark:decoration-neutral-100 underline-offset-[5px]',
  'transition-opacity hover:opacity-80',
);

type BlogPostListItemProps = {
  post: MDXPost;
};

export function BlogPostListItem({ post }: BlogPostListItemProps) {
  return (
    <article className="py-4 first:pt-0">
      <Link
        href={`/blog/${post.slug}`}
        className={cn(blogPostTitleClassName, 'text-[15px] sm:text-base')}
      >
        {post.metadata.title}
      </Link>
    </article>
  );
}

type BlogPostListProps = {
  posts: MDXPost[];
  className?: string;
};

export function BlogPostList({ posts, className }: BlogPostListProps) {
  return (
    <div className={cn(className)}>
      {posts.map((post) => (
        <BlogPostListItem key={post.slug} post={post} />
      ))}
    </div>
  );
}
