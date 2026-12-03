import {
  SITE_AUTHOR,
  SITE_AUTHOR_FULL,
  SITE_DESCRIPTION,
  SITE_HANDLE,
  SITE_NAME,
  SITE_URL,
  SOCIAL_PROFILES,
} from '@/libs/config/site';
import { BLOG_POST_AUTHOR, type MDXPost } from '@/modules/blog/utils';

export function createWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: SITE_NAME,
        alternateName: [SITE_HANDLE, SITE_AUTHOR, SITE_AUTHOR_FULL],
        url: SITE_URL,
        description: SITE_DESCRIPTION,
        inLanguage: 'en',
        publisher: { '@id': `${SITE_URL}/#person` },
        author: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: SITE_AUTHOR,
        alternateName: [SITE_HANDLE, SITE_AUTHOR_FULL],
        givenName: 'Aldy',
        familyName: 'Kusuma',
        url: SITE_URL,
        image: `${SITE_URL}${BLOG_POST_AUTHOR.image}`,
        jobTitle: 'Software engineer',
        worksFor: {
          '@type': 'Organization',
          name: 'Pintu',
          url: 'https://pintu.co.id/',
        },
        knowsAbout: [
          'React',
          'TypeScript',
          'React Native',
          'web development',
          'software engineering',
          'frontend architecture',
        ],
        sameAs: [...SOCIAL_PROFILES],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${SITE_AUTHOR} (${SITE_HANDLE})`,
        description: SITE_DESCRIPTION,
        mainEntity: { '@id': `${SITE_URL}/#person` },
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
    ],
  };
}

export function createBlogPostingJsonLd(post: MDXPost) {
  const url = `${SITE_URL}/blog/${post.slug}`;
  const ogImage = `${SITE_URL}/og?title=${encodeURIComponent(post.metadata.title)}`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': `${url}#article`,
        headline: post.metadata.title,
        description: post.metadata.summary,
        datePublished: post.metadata.publishedAt,
        dateModified: post.metadata.publishedAt,
        url,
        image: ogImage,
        author: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: BLOG_POST_AUTHOR.name,
          url: SITE_URL,
          alternateName: [SITE_HANDLE, SITE_AUTHOR_FULL],
        },
        publisher: {
          '@type': 'Person',
          '@id': `${SITE_URL}/#person`,
          name: BLOG_POST_AUTHOR.name,
          url: SITE_URL,
        },
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': url,
        },
        keywords: post.metadata.topics.join(', '),
        inLanguage: post.metadata.language ?? 'en',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: SITE_URL,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: post.metadata.title,
            item: url,
          },
        ],
      },
    ],
  };
}
