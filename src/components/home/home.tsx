'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { COMPANY_BRANDS } from '@/components/home/company-logos';
import { ContributionSkyline } from '@/components/home/contribution-skyline';
import { PixelLogo } from '@/components/home/pixel-logo';
import { PlacesVisited } from '@/components/home/places-visited';
import { columnClassName, Row, SectionLabel } from '@/components/list';
import { type CaseStudyMetadata, formatDate, type MDXPost } from '@/lib/blog';
import { groupByCompany } from '@/lib/companies';
import { type Contributions, GITHUB_USERNAMES } from '@/lib/contributions';
import { cn } from '@/lib/utils';

type HomePageClientProps = {
  year: number;
  contributions: Contributions | null;
  posts?: MDXPost[];
  caseStudies?: MDXPost<CaseStudyMetadata>[];
};

const tools = [
  { name: 'Claude Code', href: 'https://claude.com/product/claude-code' },
  { name: 'Grok Bot', href: 'https://grok.com/' },
  { name: 'Figma', href: 'https://www.figma.com/' },
  { name: 'Ghostty', href: 'https://ghostty.org/' },
  { name: 'Raycast', href: 'https://www.raycast.com/' },
  { name: 'CleanShot X', href: 'https://cleanshot.com/' },
  { name: 'Orca', href: 'https://orca.dev/' },
  { name: 'Tailscale', href: 'https://tailscale.com/' },
];

const linkClassName =
  'text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-[5px] transition-colors hover:decoration-neutral-900 dark:hover:decoration-neutral-100';

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={linkClassName}>
      {children}
    </Link>
  );
}

function HomePageClient(props: HomePageClientProps) {
  const { year, contributions, posts = [], caseStudies = [] } = props;

  return (
    <div className="min-h-screen pt-16 pb-8 text-neutral-600 dark:text-neutral-400 sm:pt-28">
      <div className={columnClassName}>
        <header className="flex items-center gap-4">
          <Image
            src="/assets/images/profile.jpg"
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
            <TextLink href="https://pintu.co.id/">Pintu</TextLink>, on crypto trading.
          </p>
          <p>
            You can find me on <TextLink href="https://github.com/caspereus">GitHub</TextLink> and{' '}
            <TextLink href="https://www.linkedin.com/in/iputualdy/">LinkedIn</TextLink>. I&apos;m
            open for projects.
          </p>
        </div>
      </div>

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
          <ContributionSkyline {...contributions} />
        </section>
      )}

      {caseStudies.length > 0 && (
        <section id="case-studies" className={cn(columnClassName, 'mt-16 sm:mt-20')}>
          <SectionLabel action={<TextLink href="/case-studies">All case studies</TextLink>}>
            Case studies
          </SectionLabel>
          <div className="space-y-6">
            {groupByCompany(caseStudies).map(({ name, period, items }) => (
              <section key={name}>
                <div className="flex items-center gap-4 text-sm">
                  {/* The same box for every company, so that the names line up */}
                  <span className="h-8 w-10 shrink-0">
                    {COMPANY_BRANDS[name] && (
                      <PixelLogo logo={COMPANY_BRANDS[name].logo} className="size-full" />
                    )}
                  </span>
                  <h3>{name}</h3>
                  <span className="ml-auto tabular-nums">{period}</span>
                </div>
                {/* Indented to the company's name */}
                <ul className="pl-14">
                  {items.map((study) => (
                    <Row
                      key={study.slug}
                      href={`/case-studies/${study.slug}`}
                      title={study.metadata.title}
                      isNew={study.metadata.new === 'true'}
                      stacked
                    />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      )}

      {posts.length > 0 && (
        <section id="writing" className={cn(columnClassName, 'mt-16 sm:mt-20')}>
          <SectionLabel>Writing</SectionLabel>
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

      <PlacesVisited className={cn(columnClassName, 'mt-16 sm:mt-20')} />

      <section className={cn(columnClassName, 'mt-16 sm:mt-20')}>
        <SectionLabel>Tools I use</SectionLabel>
        <ul className="flex flex-wrap gap-y-2">
          {tools.map((tool) => (
            <li key={tool.name} className="after:mx-3 after:content-['·'] last:after:content-none">
              <TextLink href={tool.href}>{tool.name}</TextLink>
            </li>
          ))}
        </ul>
      </section>

      <footer className={cn(columnClassName, 'mt-16 text-sm')}>© {year} Aldy Kusuma</footer>
    </div>
  );
}

export default HomePageClient;
