import { type Metadata } from 'next';
import React from 'react';

import { JsonLd } from '@/libs/components/JsonLd';
import { createWebsiteJsonLd } from '@/libs/utils/json-ld';
import { generateMetadata } from '@/libs/utils/metadata';
import { getBlogPosts } from '@/modules/blog/posts';
import { getContributions } from '@/modules/home/contributions';
import HomePageClient from '@/modules/home/Home';

export const metadata: Metadata = generateMetadata();

const CURRENT_YEAR = new Date().getFullYear();

export default async function HomePage() {
  const contributions = await getContributions();
  const posts = getBlogPosts();

  return (
    <>
      <JsonLd data={createWebsiteJsonLd()} />
      <HomePageClient contributions={contributions} year={CURRENT_YEAR} posts={posts} />
    </>
  );
}
