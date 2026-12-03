import { type Metadata } from 'next';

import { type MDXPost } from '@/modules/blog/utils';

import { defaultMetadata } from '../config/metadata';
import { SITE_URL, TWITTER_HANDLE } from '../config/site';

export function generateMetadata(customMetadata?: Partial<Metadata>): Metadata {
  if (!customMetadata) {
    return defaultMetadata;
  }

  return {
    ...defaultMetadata,
    ...customMetadata,
    openGraph: {
      ...defaultMetadata.openGraph,
      ...customMetadata.openGraph,
    },
    twitter: {
      ...defaultMetadata.twitter,
      ...customMetadata.twitter,
    },
    alternates: {
      ...defaultMetadata.alternates,
      ...customMetadata.alternates,
    },
    robots: customMetadata.robots ?? defaultMetadata.robots,
  };
}

export function createBlogPostMetadata(post: MDXPost): Metadata {
  const { title, publishedAt, summary, topics } = post.metadata;
  const url = `${SITE_URL}/blog/${post.slug}`;
  const ogImage = `${SITE_URL}/og?title=${encodeURIComponent(title)}`;

  return generateMetadata({
    title: `${title} | ialdyksma.dev`,
    description: summary,
    keywords: [...topics, 'blog', 'software engineering', 'web development'],
    openGraph: {
      title,
      description: summary,
      type: 'article',
      publishedTime: publishedAt,
      url,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      title,
      description: summary,
      images: [ogImage],
      creator: TWITTER_HANDLE,
      site: TWITTER_HANDLE,
    },
    alternates: {
      canonical: url,
    },
  });
}
