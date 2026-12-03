import React from 'react';

import { BlogPostLayout } from '@/modules/blog/components/BlogPostLayout';
import PostContent from '@/modules/blog/components/PostContent';

import { BLOG_POST_AUTHOR, type MDXPost } from './utils';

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
      >
        <React.Suspense fallback={<p className="text-[15px] text-white">Loading…</p>}>
          <PostContent content={post.content} />
        </React.Suspense>
      </BlogPostLayout>
    </div>
  );
}

export default BlogDetailPageClient;
