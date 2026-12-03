import { type Metadata } from 'next';
import { notFound } from 'next/navigation';

import { JsonLd } from '@/libs/components/JsonLd';
import { createBlogPostingJsonLd } from '@/libs/utils/json-ld';
import { createBlogPostMetadata } from '@/libs/utils/metadata';
import BlogDetailPageClient from '@/modules/blog/BlogDetail';
import { getBlogPosts } from '@/modules/blog/posts';
import { type MDXPost } from '@/modules/blog/utils';

type BlogDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = getBlogPosts();

  return posts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata(props: BlogDetailPageProps): Promise<Metadata> {
  const params = await props.params;
  const post = getBlogPosts().find((post) => post.slug === params.slug);

  if (!post) {
    return {};
  }

  return createBlogPostMetadata(post);
}

async function BlogDetailPage(props: BlogDetailPageProps) {
  const params = await props.params;
  const posts = getBlogPosts();
  const activePost = posts.find((post) => post.slug === params.slug);
  let relatedPosts: MDXPost[] = [];

  if (activePost === undefined || params.slug.length === 0) {
    return notFound();
  }

  relatedPosts = posts
    .filter(
      (post) =>
        post.metadata.topics.some((topic) => activePost.metadata.topics.includes(topic)) &&
        post.slug !== params.slug,
    )
    .splice(0, 3);

  return (
    <>
      <JsonLd data={createBlogPostingJsonLd(activePost)} />
      <BlogDetailPageClient post={activePost} relatedPosts={relatedPosts} />
    </>
  );
}

export default BlogDetailPage;
