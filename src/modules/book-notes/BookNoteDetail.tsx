import Link from 'next/link';
import React from 'react';

import PostContent from '@/modules/blog/components/PostContent';
import { fictionLabel, formatDateRange, formatRating } from '@/modules/book-notes/format';
import { type BookNote } from '@/modules/book-notes/utils';

type BookNoteDetailProps = {
  note: BookNote;
};

type MetaRow = {
  label: string;
  value: string;
};

function BookNoteDetail({ note }: BookNoteDetailProps) {
  const { metadata, content } = note;
  const rating = formatRating(metadata.rating);

  const rows: MetaRow[] = [
    { label: 'Author', value: metadata.author },
    { label: 'Fiction?', value: fictionLabel(metadata.fiction) },
    { label: 'Genres', value: metadata.genres.join(', ') },
  ];

  if (rating) {
    rows.push({ label: 'Rating', value: rating });
  }

  rows.push(
    {
      label: 'Date Finished',
      value: formatDateRange(metadata.startedAt, metadata.finishedAt),
    },
    { label: 'Notes Status', value: metadata.notesStatus },
  );

  return (
    <div className="relative mx-auto min-h-screen w-full min-w-0 max-w-[35rem] px-6 pt-16 pb-10 sm:pt-24 md:pt-28">
      <header className="mb-12 sm:mb-14">
        <p className="mb-4 text-[15px] leading-[1.75] text-neutral-500 sm:text-base">
          <Link
            href="/books"
            className="text-neutral-200 underline decoration-neutral-200 underline-offset-[5px] transition-colors hover:text-white hover:decoration-white"
          >
            Book notes
          </Link>
        </p>
        <h1 className="text-[15px] font-normal leading-[1.75] text-white sm:text-base">
          {metadata.title}
        </h1>

        <dl className="mt-6 space-y-2.5 text-[15px] leading-[1.75] sm:text-base">
          {rows.map((row) => (
            <div
              key={row.label}
              className="grid grid-cols-[7.5rem_minmax(0,1fr)] gap-x-3 sm:grid-cols-[8.5rem_minmax(0,1fr)]"
            >
              <dt className="text-neutral-500">{row.label}</dt>
              <dd className="min-w-0 text-neutral-300">{row.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <React.Suspense fallback={<p className="text-[15px] text-white">Loading…</p>}>
        <PostContent content={content} />
      </React.Suspense>
    </div>
  );
}

export default BookNoteDetail;
