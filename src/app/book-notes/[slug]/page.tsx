import { type Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { BookDrawing } from '@/components/book-drawing';
import { columnClassName } from '@/components/list';
import { formatDate } from '@/lib/blog';
import { BOOK_NOTES } from '@/lib/book-notes';
import { generateMetadata as createMetadata } from '@/lib/metadata';
import { SITE_URL } from '@/lib/site';
import { cn } from '@/lib/utils';

type Props = {
  params: Promise<{ slug: string }>;
};

const findBook = (slug: string) => BOOK_NOTES.find((book) => book.slug === slug);

export function generateStaticParams() {
  return BOOK_NOTES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const book = findBook((await params).slug);
  if (!book) return {};

  return createMetadata({
    title: `${book.title} | ialdyksma.dev`,
    description: book.summary[0],
    alternates: { canonical: `${SITE_URL}/book-notes/${book.slug}` },
    robots: { index: false, follow: false },
  });
}

export default async function BookNotePage({ params }: Props) {
  const book = findBook((await params).slug);
  if (!book) notFound();

  return (
    <article className={cn(columnClassName, 'min-h-screen pt-16 pb-10 sm:pt-28')}>
      <header className="mb-10">
        <nav aria-label="Breadcrumb" className="mb-6 text-sm">
          <Link
            href="/book-notes"
            className="text-neutral-600 dark:text-neutral-400 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100"
          >
            Book notes
          </Link>
        </nav>
        <div className="mb-6">
          <BookDrawing rating={book.rating} />
        </div>
        <h1 className="text-2xl font-medium leading-snug tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl">
          {book.title}
        </h1>
        <p className="mt-4 text-[15px] leading-[1.75] text-neutral-600 dark:text-neutral-400 sm:text-base">
          {book.author} · Finished {formatDate(book.finishedAt)} · {book.rating}/5
        </p>
      </header>

      <div className="blog-content">
        <ul>
          {book.summary.map((sentence) => (
            <li key={sentence}>{sentence}</li>
          ))}
        </ul>
        <p>{book.impressions}</p>
        <p>{book.discovery}</p>
        <h2 className="mt-8 font-medium">Who should read it</h2>
        <p>{book.audience}</p>
      </div>
    </article>
  );
}
