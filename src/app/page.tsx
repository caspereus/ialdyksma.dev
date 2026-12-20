import { type Metadata } from 'next';
import React from 'react';

import HomePageClient from '@/components/home/home';
import { JsonLd } from '@/components/json-ld';
import { getContributions } from '@/lib/contributions';
import { createWebsiteJsonLd } from '@/lib/json-ld';
import { generateMetadata } from '@/lib/metadata';
import { getBlogPosts, getCaseStudies } from '@/lib/posts';

export const metadata: Metadata = generateMetadata();

/** The rest are on /writing */
const MAX_HOME_POSTS = 8;

const CURRENT_YEAR = new Date().getFullYear();

export default async function HomePage() {
  const contributions = await getContributions();
  const posts = getBlogPosts().slice(0, MAX_HOME_POSTS);
  const caseStudies = getCaseStudies();

  return (
    <>
      <JsonLd data={createWebsiteJsonLd()} />
      <HomePageClient
        contributions={contributions}
        year={CURRENT_YEAR}
        posts={posts}
        caseStudies={caseStudies}
      />
    </>
  );
}
