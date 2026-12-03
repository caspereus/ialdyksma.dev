import type { MetadataRoute } from 'next';

import { SITE_URL } from '@/libs/config/site';
import { getBlogPosts } from '@/modules/blog/posts';
import { getPublishedBookNotes } from '@/modules/book-notes/utils';

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts();
  const bookNotes = getPublishedBookNotes();

  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/books`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    ...posts.map((post) => ({
      url: `${SITE_URL}/blog/${post.slug}`,
      lastModified: new Date(post.metadata.publishedAt),
      changeFrequency: 'yearly' as const,
      priority: 0.6,
    })),
    ...bookNotes.map((note) => ({
      url: `${SITE_URL}/books/${note.slug}`,
      lastModified: new Date(note.metadata.publishedAt),
      changeFrequency: 'yearly' as const,
      priority: 0.5,
    })),
  ];
}
