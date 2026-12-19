import { type Metadata } from 'next';
import Link from 'next/link';

import { CaseStudyGroups } from '@/components/case-study-groups';
import { columnClassName } from '@/components/list';
import { generateMetadata } from '@/lib/metadata';
import { getCaseStudies } from '@/lib/posts';
import { SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = generateMetadata({
  title: 'Case studies | ialdyksma.dev',
  description: 'How Aldy Kusuma approached and built selected projects.',
  alternates: { canonical: `${SITE_URL}/case-studies` },
});

export default function CaseStudiesPage() {
  return (
    <div
      className={cn(
        columnClassName,
        'min-h-screen pt-16 pb-10 text-neutral-600 dark:text-neutral-400 sm:pt-28',
      )}
    >
      <header className="mb-12">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <Link
            href="/"
            className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Aldy Kusuma
          </Link>
        </nav>
        <h1 className="text-2xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl">
          Case studies
        </h1>
        <p className="mt-4 leading-[1.75]">
          The problems behind some projects and how I handled them.
        </p>
      </header>

      <CaseStudyGroups studies={getCaseStudies()} heading="h2" showRole />
    </div>
  );
}
