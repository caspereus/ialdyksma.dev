import React from 'react';

import { CustomMDX } from '@/components/blog/mdx';
import { BlogPostLayout } from '@/components/blog/post-layout';
import { BLOG_POST_AUTHOR, type MDXPost } from '@/lib/blog';

type BlogDetailPageProps = {
  post: MDXPost;
  relatedPosts?: MDXPost[];
};

function BlogDetailPageClient(props: BlogDetailPageProps) {
  const { post, relatedPosts } = props;

  return (
    <div className="relative mx-auto min-h-screen w-full min-w-0 max-w-[35rem] px-6 pt-16 pb-10 sm:pt-24 md:pt-28">
      <BlogPostLayout
        title={post.metadata.title}
        description={post.metadata.summary}
        author={BLOG_POST_AUTHOR}
        pubDate={post.metadata.publishedAt}
        content={post.content}
        relatedPosts={relatedPosts}
        path={`/blog/${post.slug}`}
        isNew={post.metadata.new === 'true'}
      >
        <React.Suspense
          fallback={<p className="text-[15px] text-neutral-900 dark:text-neutral-100">Loading…</p>}
        >
          <CustomMDX source={post.content} />
        </React.Suspense>
      </BlogPostLayout>
    </div>
  );
}

export default BlogDetailPageClient;
