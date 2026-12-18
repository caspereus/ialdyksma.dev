import { type Metadata } from 'next';
import Link from 'next/link';

import { BookDrawing } from '@/components/book-drawing';
import { columnClassName, Row, SectionLabel } from '@/components/list';
import { BOOK_NOTES } from '@/lib/book-notes';
import { generateMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

export const metadata: Metadata = generateMetadata({
  title: 'Book notes | ialdyksma.dev',
  description: 'Notes on books Aldy Kusuma has read.',
  alternates: { canonical: `${SITE_URL}/book-notes` },
  // Keep it out of search while the entries are sample data
  robots: { index: false, follow: false },
});

const SHELVES = [
  { label: 'Non-fiction', isFiction: false },
  { label: 'Fiction', isFiction: true },
];

export default function BookNotesPage() {
  return (
    <div
      className={cn(
        columnClassName,
        'min-h-screen pt-16 pb-10 text-neutral-600 dark:text-neutral-400 sm:pt-28',
      )}
    >
      <header>
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <Link
            href="/"
            className="transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Aldy Kusuma
          </Link>
        </nav>
        <div className="mb-6">
          <BookDrawing />
        </div>
        <h1 className="text-2xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl">
          Book notes
        </h1>
        <p className="mt-4 leading-[1.75]">
          What I took away from the books I read. These entries are sample data.
        </p>
      </header>

      {SHELVES.map((shelf) => (
        <section key={shelf.label} className="mt-16">
          <SectionLabel>{shelf.label}</SectionLabel>
          <ul>
            {BOOK_NOTES.filter((book) => book.isFiction === shelf.isFiction)
              // Most recently finished first, like the writing list
              .sort((a, b) => b.finishedAt.localeCompare(a.finishedAt))
              .map((book) => (
                <Row
                  key={book.slug}
                  href={`/book-notes/${book.slug}`}
                  title={book.title}
                  meta={book.author}
                />
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
