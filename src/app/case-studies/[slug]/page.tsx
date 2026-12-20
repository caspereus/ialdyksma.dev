import { type Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import React from 'react';

import { CustomMDX } from '@/components/blog/mdx';
import { BlogPostPreviewRail } from '@/components/blog/post-preview-rail';
import { CompanyLogo } from '@/components/company-logo';
import { JsonLd } from '@/components/json-ld';
import { columnClassName } from '@/components/list';
import { ShareLinks } from '@/components/share-links';
import { TextLink } from '@/components/text-link';
import { getPeriod } from '@/lib/companies';
import { createCaseStudyJsonLd } from '@/lib/json-ld';
import { generateMetadata as createMetadata } from '@/lib/metadata';
import { getCaseStudies } from '@/lib/posts';
import { CONTACT_EMAIL, SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

type Props = {
  params: Promise<{ slug: string }>;
};

const findStudy = (slug: string) => getCaseStudies().find((study) => study.slug === slug);

export function generateStaticParams() {
  return getCaseStudies().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = findStudy((await params).slug);
  if (!study) return {};

  const { title, summary } = study.metadata;
  const url = `${SITE_URL}/case-studies/${study.slug}`;
  const ogImage = `${SITE_URL}/og?title=${encodeURIComponent(title)}`;
  const images = [{ url: ogImage, width: 1200, height: 630, alt: title }];

  return createMetadata({
    title: `${title} | ialdyksma.dev`,
    description: summary,
    openGraph: { title, description: summary, type: 'article', url, images },
    twitter: { title, description: summary, images: [ogImage] },
    alternates: { canonical: url },
  });
}

export default async function CaseStudyPage({ params }: Props) {
  const study = findStudy((await params).slug);
  if (!study) notFound();

  const { title, summary, company, role, period = getPeriod(company) } = study.metadata;

  return (
    <div className={cn(columnClassName, 'relative min-h-screen pt-16 pb-10 sm:pt-28')}>
      <JsonLd data={createCaseStudyJsonLd(study)} />
      <BlogPostPreviewRail content={study.content} />
      <header className="mb-14">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm">
          <Link
            href="/case-studies"
            className="text-neutral-600 dark:text-neutral-400 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Case studies
          </Link>
        </nav>
        <CompanyLogo name={company} className="mb-6 block h-12 w-auto" />
        <h1 className="text-2xl font-medium leading-snug tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl">
          {title}
        </h1>
        {/* Close to the title it belongs to. Wraps between the parts, not inside them */}
        <p className="mt-3 text-sm leading-[1.75] text-neutral-600 dark:text-neutral-400">
          {[company, role, period].filter(Boolean).map((part, index) => (
            <React.Fragment key={part}>
              {index > 0 && ' · '}
              <span className="whitespace-nowrap">{part}</span>
            </React.Fragment>
          ))}
        </p>
        <p className="mt-6 text-[15px] leading-[1.75] text-neutral-600 dark:text-neutral-400 sm:text-base">
          {summary}
        </p>
      </header>

      <CustomMDX source={study.content} />

      <p className="mt-12 text-[15px] leading-[1.75] text-neutral-600 dark:text-neutral-400 sm:text-base">
        Working on something similar? Email me at{' '}
        <TextLink href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</TextLink>.
      </p>

      <ShareLinks path={`/case-studies/${study.slug}`} title={title} className="mt-12" />
    </div>
  );
}
