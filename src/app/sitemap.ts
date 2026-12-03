import type { MetadataRoute } from 'next';

import { getBlogPosts } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts();

  return [
    {
      url: SITE_URL,
      // Posts are sorted newest first, so this only moves when something is published
      lastModified: posts[0] ? new Date(posts[0].metadata.publishedAt) : undefined,
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.metadata.publishedAt),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
