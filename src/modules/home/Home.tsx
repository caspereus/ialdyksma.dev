'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { cn } from '@/libs/utils/utils';

import { type MDXPost } from '../blog/utils';
import { formatBookDate } from '../book-notes/format';
import { ContributionHeatmap } from './components/ContributionHeatmap';
import { type Contributions, GITHUB_USERNAMES } from './contributions';

type HomePageClientProps = {
  year: number;
  contributions: Contributions | null;
  posts?: MDXPost[];
};

const tools = [
  { name: 'Claude Code', href: 'https://claude.com/product/claude-code' },
  { name: 'Grok Bot', href: 'https://grok.com/' },
  { name: 'Figma', href: 'https://www.figma.com/' },
  { name: 'Ghostty', href: 'https://ghostty.org/' },
];

const linkClassName =
  'text-neutral-100 underline decoration-neutral-600 underline-offset-[5px] transition-colors hover:decoration-white';

const columnClassName = 'mx-auto w-full max-w-[35rem] px-6';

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

function SectionLabel({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-neutral-400">
      <h2>{children}</h2>
      {action}
    </div>
  );
}

function Row({ href, title, meta }: { href: string; title: string; meta?: string }) {
  return (
    <li className="border-t border-neutral-800">
      <Link
        href={href}
        className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <span className="font-medium text-neutral-100 underline-offset-[5px] group-hover:underline">
          {title}
        </span>
        {meta && <span className="shrink-0 text-sm text-neutral-400">{meta}</span>}
      </Link>
    </li>
  );
}

function HomePageClient(props: HomePageClientProps) {
  const { year, contributions, posts = [] } = props;

  return (
    <div className="min-h-screen pt-16 pb-8 text-neutral-400 sm:pt-28">
      <div className={columnClassName}>
        <header className="flex items-center gap-4">
          <Image
            src="/assets/images/profile.jpg"
            alt="Aldy Kusuma"
            width={52}
            height={52}
            priority
            className="size-[52px] rounded-2xl object-cover shadow-md"
          />
          <div>
            <h1 className="font-medium text-neutral-100">Aldy Kusuma</h1>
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
        <section className="mx-auto mt-24 w-full max-w-[55rem] px-6 sm:mt-32">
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
          <ContributionHeatmap {...contributions} />
        </section>
      )}

      {posts.length > 0 && (
        <section id="writing" className={cn(columnClassName, 'mt-24 sm:mt-32')}>
          <SectionLabel>Writing</SectionLabel>
          <ul>
            {posts.map((post) => (
              <Row
                key={post.slug}
                href={`/blog/${post.slug}`}
                title={post.metadata.title}
                meta={formatBookDate(post.metadata.publishedAt)}
              />
            ))}
          </ul>
        </section>
      )}

      <section className={cn(columnClassName, 'mt-24 sm:mt-32')}>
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
