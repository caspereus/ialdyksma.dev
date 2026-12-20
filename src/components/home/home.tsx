'use client';

import Image from 'next/image';
import React from 'react';

import { CaseStudyBento } from '@/components/home/case-study-bento';
import { ContributionCalendar } from '@/components/home/contribution-calendar';
import { PlacesVisited } from '@/components/home/places-visited';
import { type Tool, ToolList } from '@/components/home/tool-list';
import { columnClassName, Row, SectionLabel } from '@/components/list';
import { linkClassName, TextLink } from '@/components/text-link';
import { type CaseStudyMetadata, formatDate, type MDXPost } from '@/lib/blog';
import { type Contributions, GITHUB_USERNAMES } from '@/lib/contributions';
import { CONTACT_EMAIL } from '@/lib/site';
import { cn } from '@/lib/utils';

type HomePageClientProps = {
  year: number;
  contributions: Contributions | null;
  posts?: MDXPost[];
  caseStudies?: MDXPost<CaseStudyMetadata>[];
};

const tools: Tool[] = [
  {
    name: 'Claude Code',
    href: 'https://claude.com/product/claude-code',
    thumbnail: '/assets/images/tools/claude-code.webp',
  },
  {
    name: 'Grok Bot',
    href: 'https://grok.com/',
    thumbnail: '/assets/images/tools/grok.webp',
  },
  {
    name: 'Figma',
    href: 'https://www.figma.com/',
    thumbnail: '/assets/images/tools/figma.webp',
  },
  {
    name: 'Ghostty',
    href: 'https://ghostty.org/',
    thumbnail: '/assets/images/tools/ghostty.webp',
  },
  {
    name: 'Raycast',
    href: 'https://www.raycast.com/',
    thumbnail: '/assets/images/tools/raycast.webp',
  },
  {
    name: 'CleanShot X',
    href: 'https://cleanshot.com/',
    thumbnail: '/assets/images/tools/cleanshot.webp',
  },
  {
    name: 'Orca',
    href: 'https://orca.dev/',
    thumbnail: '/assets/images/tools/orca.webp',
  },
  {
    name: 'Tailscale',
    href: 'https://tailscale.com/',
    thumbnail: '/assets/images/tools/tailscale.webp',
  },
];

function HomePageClient(props: HomePageClientProps) {
  const { year, contributions, posts = [], caseStudies = [] } = props;

  return (
    <div className="min-h-screen pt-16 pb-8 text-neutral-600 dark:text-neutral-400 sm:pt-28">
      <div className={columnClassName}>
        <header className="flex items-center gap-4">
          <Image
            src="/assets/images/aldy-kusuma.jpg"
            alt="Aldy Kusuma"
            width={52}
            height={52}
            priority
            className="size-[52px] rounded-2xl border border-neutral-200 dark:border-neutral-800 object-cover"
          />
          <div>
            <h1 className="font-medium text-neutral-900 dark:text-neutral-100">Aldy Kusuma</h1>
            <p className="text-sm">Software Engineer</p>
          </div>
        </header>

        <div className="mt-14 space-y-6 leading-[1.75]">
          <p>
            I build interfaces for products people use every day. Now at{' '}
            <TextLink href="https://pintu.co.id/">Pintu</TextLink>, on crypto trading. Before that,
            I was at Ruangguru and ReCharge.
          </p>
          <p>
            You can find me on <TextLink href="https://github.com/caspereus">GitHub</TextLink> and{' '}
            <TextLink href="https://www.linkedin.com/in/iputualdy/">LinkedIn</TextLink>.
          </p>
        </div>
      </div>

      {caseStudies.length > 0 && (
        <section id="case-studies" className="mx-auto mt-16 w-full max-w-[64rem] px-6 sm:mt-20">
          <SectionLabel action={<TextLink href="/case-studies">All case studies</TextLink>}>
            Case studies
          </SectionLabel>
          <CaseStudyBento studies={caseStudies} />
        </section>
      )}

      {posts.length > 0 && (
        <section id="writing" className={cn(columnClassName, 'mt-16 sm:mt-20')}>
          <SectionLabel action={<TextLink href="/writing">All writing</TextLink>}>
            Writing
          </SectionLabel>
          <ul>
            {posts.map((post) => (
              <Row
                key={post.slug}
                href={`/blog/${post.slug}`}
                title={post.metadata.title}
                meta={formatDate(post.metadata.publishedAt)}
                isNew={post.metadata.new === 'true'}
                stacked
              />
            ))}
          </ul>
        </section>
      )}

      {contributions && (
        <section className={cn(columnClassName, 'mt-16 sm:mt-20')}>
          <SectionLabel
            action={
              <span className="flex gap-3">
                {GITHUB_USERNAMES.map((username) => (
                  <TextLink key={username} href={`https://github.com/${username}`}>
                    @{username}
                  </TextLink>
                ))}
              </span>
            }
          >
            {contributions.total} contributions in the last year
          </SectionLabel>
          <ContributionCalendar {...contributions} />
        </section>
      )}

      <PlacesVisited className={cn(columnClassName, 'mt-16 sm:mt-20')} />

      <section className={cn(columnClassName, 'mt-16 sm:mt-20')}>
        <SectionLabel>Tools I use</SectionLabel>
        <ToolList tools={tools} linkClassName={linkClassName} />
      </section>

      <section id="contact" className={cn(columnClassName, 'mt-16 sm:mt-20')}>
        <SectionLabel>Contact</SectionLabel>
        <p className="leading-[1.75]">
          I&apos;m open for projects. Email me at{' '}
          <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
        </p>
      </section>

      <footer className={cn(columnClassName, 'mt-16 flex justify-between gap-4 text-sm')}>
        <p>© {year} Aldy Kusuma</p>
        <TextLink href="/feed.xml">RSS</TextLink>
      </footer>
    </div>
  );
}

export default HomePageClient;
