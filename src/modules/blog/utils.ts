import { buildUrl } from 'cloudinary-build-url';

import { SITE_AUTHOR, SITE_NAME, SITE_URL } from '@/libs/config/site';

const BLOG_AUTHOR = SITE_AUTHOR;

export type BlogCardPost = {
  id: string;
  title: string;
  summary: string;
  label: string;
  author: string;
  published: string;
  url: string;
  image?: string;
};
const CLOUDINARY_CLOUD_NAME = 'dq41ipmyc';

export const BLOG_POST_AUTHOR = {
  name: BLOG_AUTHOR,
  website: SITE_URL,
  websiteName: SITE_NAME,
  image: '/assets/images/profile.jpg',
};

export function resolveBlogImageSrc(thumbnail?: string): string | undefined {
  if (!thumbnail?.trim()) return undefined;
  if (thumbnail.startsWith('http://') || thumbnail.startsWith('https://')) return thumbnail;
  if (thumbnail.startsWith('/')) return thumbnail;

  return buildUrl(thumbnail, {
    cloud: { cloudName: CLOUDINARY_CLOUD_NAME },
  });
}

// ==============================================
// Type Definitions
// ==============================================

export type BaseMetadata = {
  title: string;
  publishedAt: string;
  topics: string[];
  duration: string;
  language?: string; // 'en' | 'id'
};

export type BlogMetadata = BaseMetadata & {
  summary: string;
  thumbnail?: string;
};

export type MDXPost<T extends BaseMetadata = BlogMetadata> = {
  metadata: T;
  slug: string;
  content: string;
};

// ==============================================
// Display Utilities
// ==============================================

export function formatTopicLabel(topic: string): string {
  const normalized = topic
    .split(/[\s-_]+/)
    .filter(Boolean)
    .join(' ')
    .toLowerCase();

  if (!normalized) return topic;

  return normalized.charAt(0).toUpperCase() + normalized.slice(1);
}

export { getTocHeadings, slugifyHeading, type TocHeading } from './lib/headings';

// ==============================================
// Date Formatting Utilities
// ==============================================

/**
 * Formats a date string with optional relative time
 * @param date - Date string to format
 * @param includeRelative - Whether to include relative time (e.g., "2 days ago")
 */
export function formatDate(date: string, includeRelative = false): string {
  const currentDate = new Date();
  const targetDate = new Date(!date.includes('T') ? `${date}T00:00:00` : date);

  // Calculate time differences
  const yearsAgo = currentDate.getFullYear() - targetDate.getFullYear();
  const monthsAgo = currentDate.getMonth() - targetDate.getMonth();
  const daysAgo = currentDate.getDate() - targetDate.getDate();

  // Generate relative time string
  let relativeTime = 'Today';
  if (yearsAgo > 0) relativeTime = `${yearsAgo}y ago`;
  else if (monthsAgo > 0) relativeTime = `${monthsAgo}mo ago`;
  else if (daysAgo > 0) relativeTime = `${daysAgo}d ago`;

  // Format full date
  const fullDate = targetDate.toLocaleString('en-us', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  return includeRelative ? `${fullDate} (${relativeTime})` : fullDate;
}

export function mapPostsToBlogCards(posts: MDXPost<BlogMetadata>[]): BlogCardPost[] {
  return posts.map((post) => ({
    id: post.slug,
    title: post.metadata.title,
    summary: post.metadata.summary,
    label: formatTopicLabel(post.metadata.topics[0] ?? 'Blog'),
    author: BLOG_AUTHOR,
    published: formatDate(post.metadata.publishedAt),
    url: `/blog/${post.slug}`,
    image: resolveBlogImageSrc(post.metadata.thumbnail),
  }));
}
