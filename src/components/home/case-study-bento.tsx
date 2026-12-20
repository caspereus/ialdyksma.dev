import Link from 'next/link';

import { FEATURED_DRAWINGS } from '@/components/home/case-study-drawings';
import { NewMark } from '@/components/new-mark';
import { type CaseStudyMetadata, type MDXPost } from '@/lib/blog';
import { getPeriod } from '@/lib/companies';
import { cn } from '@/lib/utils';

/** Selected case studies as cards, wide and narrow ones taking turns. */
export function CaseStudyBento({ studies }: { studies: MDXPost<CaseStudyMetadata>[] }) {
  const cards = Object.entries(FEATURED_DRAWINGS).flatMap(([slug, Drawing]) => {
    const study = studies.find((item) => item.slug === slug);
    return study ? [{ ...study, Drawing }] : [];
  });

  return (
    <ul className="grid gap-3 md:grid-cols-12">
      {cards.map(({ slug, metadata, Drawing }, index) => {
        // Rows of two: wide then narrow, then the other way round
        const wide = index % 4 === 0 || index % 4 === 3;
        return (
          <li key={slug} className={wide ? 'md:col-span-7' : 'md:col-span-5'}>
            <Link
              href={`/case-studies/${slug}`}
              className="group grid h-full grid-rows-[auto_1fr_auto] gap-5 overflow-hidden rounded-3xl border border-neutral-200 bg-neutral-100 p-5 outline-none transition-colors hover:border-neutral-300 focus-visible:ring-2 focus-visible:ring-blue-600 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:border-neutral-700 sm:grid-cols-[minmax(0,1fr)_auto] sm:grid-rows-[1fr_auto] sm:p-6 md:max-lg:grid-cols-1 md:max-lg:grid-rows-[auto_1fr_auto]"
            >
              <div>
                <h3 className="max-w-xs text-balance text-lg font-medium leading-snug tracking-[-0.02em] text-neutral-900 dark:text-neutral-100">
                  {metadata.title}
                </h3>
                <p className="mt-1.5 text-sm tabular-nums">
                  {metadata.company}, {metadata.period ?? getPeriod(metadata.company)}
                </p>
                {metadata.new === 'true' && <NewMark className="mt-2" />}
              </div>
              <div
                className={cn(
                  'w-52 self-center justify-self-center sm:max-md:col-start-2 sm:max-md:row-span-2 sm:max-md:row-start-1 lg:col-start-2 lg:row-span-2 lg:row-start-1',
                  wide ? 'lg:w-60' : 'lg:w-44',
                )}
              >
                <Drawing />
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-900 dark:text-neutral-100">
                Read the story
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="size-4 transition-transform duration-200 motion-safe:group-hover:translate-x-0.5"
                >
                  <path d="M5 12h14M13 18l6-6M13 6l6 6" />
                </svg>
              </span>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
