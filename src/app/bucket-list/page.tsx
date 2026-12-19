import { type Metadata } from 'next';
import Link from 'next/link';

import { BUCKET, SPRITE_SIZE } from '@/components/home/landmarks';
import { columnClassName } from '@/components/list';
import { BUCKET_LIST } from '@/lib/bucket-list';
import { generateMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = generateMetadata({
  title: 'Bucket list | ialdyksma.dev',
  description: 'Things I want to do at least once.',
  alternates: { canonical: `${SITE_URL}/bucket-list` },
  // Remove once the sample entries are replaced
  robots: { index: false },
});

// Done items first, keeping the order they were written in
const items = BUCKET_LIST.toSorted((a, b) => Number(b.done) - Number(a.done));
const doneCount = items.filter((item) => item.done).length;

export default function BucketListPage() {
  return (
    <div
      className={cn(
        columnClassName,
        'min-h-screen pt-16 pb-16 text-neutral-600 dark:text-neutral-400 sm:pt-28',
      )}
    >
      <nav className="mb-6 text-sm">
        <Link
          href="/"
          className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
        >
          Aldy Kusuma
        </Link>
      </nav>

      {/* One unit of margin all round for the outline, at a whole number of pixels per unit */}
      <svg
        aria-hidden="true"
        viewBox={`-1 -1 ${SPRITE_SIZE + 2} ${SPRITE_SIZE + 2}`}
        shapeRendering="crispEdges"
        className="mb-8 size-[7.875rem]"
      >
        {BUCKET.map((layer) => (
          <path key={layer.fill} fill={layer.fill} d={layer.d} />
        ))}
      </svg>
      <h1 className="text-2xl font-medium text-neutral-900 dark:text-neutral-100">Bucket list</h1>
      <p className="mt-3">Things I want to do at least once. These entries are sample data.</p>
      <p className="mt-2 text-sm tabular-nums">
        {doneCount} of {items.length} done
      </p>

      <ul className="mt-12 space-y-6">
        {items.map((item) => (
          <li key={item.title} className="flex gap-3">
            <div
              aria-hidden="true"
              className={cn(
                'mt-1 flex size-4 shrink-0 items-center justify-center rounded border',
                item.done
                  ? 'border-blue-600 bg-blue-600 text-white'
                  : 'border-neutral-300 dark:border-neutral-700',
              )}
            >
              {item.done && (
                <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" className="size-3">
                  <path
                    d="M2.5 6.5 5 9l4.5-5.5"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </div>
            <div>
              <h2 className="font-medium text-neutral-900 dark:text-neutral-100">
                {item.title}
                <span className="sr-only">, {item.done ? 'done' : 'not done yet'}</span>
              </h2>
              {item.note && <p className="mt-1 text-sm">{item.note}</p>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
