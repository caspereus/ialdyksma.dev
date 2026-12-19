import { type Metadata } from 'next';

import { type MDXPost } from '@/lib/blog';
import { defaultMetadata } from '@/lib/default-metadata';
import { SITE_URL, TWITTER_HANDLE } from '@/lib/site';

export function generateMetadata(customMetadata?: Partial<Metadata>): Metadata {
  if (!customMetadata) {
    return defaultMetadata;
  }

  // Share cards follow the page, not the homepage they would otherwise inherit from
  const own = {
    ...(customMetadata.title && { title: customMetadata.title as string }),
    ...(customMetadata.description && { description: customMetadata.description }),
  };

  return {
    ...defaultMetadata,
    ...customMetadata,
    openGraph: {
      ...defaultMetadata.openGraph,
      ...own,
      url: customMetadata.alternates?.canonical?.toString(),
      ...customMetadata.openGraph,
    },
    twitter: {
      ...defaultMetadata.twitter,
      ...own,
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
      modifiedTime: publishedAt,
      authors: [SITE_URL],
      tags: topics,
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
