import type { MetadataRoute } from 'next';

import { getBlogPosts, getCaseStudies } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts();

  const caseStudies = getCaseStudies();

  return [
    {
      url: SITE_URL,
      // Posts are sorted newest first, so this only moves when something is published
      lastModified: posts[0] ? new Date(posts[0].metadata.publishedAt) : undefined,
      changeFrequency: 'monthly',
      priority: 1,
    },
    { url: `${SITE_URL}/writing`, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.metadata.publishedAt),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    { url: `${SITE_URL}/case-studies`, changeFrequency: 'monthly' as const, priority: 0.7 },
    ...caseStudies.map((study) => ({
      url: `${SITE_URL}/case-studies/${study.slug}`,
      lastModified: new Date(study.metadata.publishedAt),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
  ];
}
