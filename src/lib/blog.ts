import { SITE_AUTHOR, SITE_NAME, SITE_URL } from '@/lib/site';

const BLOG_AUTHOR = SITE_AUTHOR;

export const BLOG_POST_AUTHOR = {
  name: BLOG_AUTHOR,
  website: SITE_URL,
  websiteName: SITE_NAME,
  image: '/assets/images/aldy-kusuma.jpg',
};

// ==============================================
// Type Definitions
// ==============================================

export type BaseMetadata = {
  title: string;
  publishedAt: string;
  topics: string[];
  duration: string;
  language?: string; // 'en' | 'id'
  new?: string; // 'true' shows the "New" mark
};

export type BlogMetadata = BaseMetadata & {
  summary: string;
  thumbnail?: string;
};

export type CaseStudyMetadata = BlogMetadata & {
  company: string; // Groups the case study lists
  role: string;
  period?: string; // When it differs from the company's, as for personal projects
};

export type MDXPost<T extends BaseMetadata = BlogMetadata> = {
  metadata: T;
  slug: string;
  content: string;
};

export function formatDate(date: string): string {
  const target = new Date(date.includes('T') ? date : `${date}T00:00:00`);
  return target.toLocaleString('en-us', { month: 'long', day: 'numeric', year: 'numeric' });
}
