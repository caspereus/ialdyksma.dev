'use client';

import Link from 'next/link';
import React from 'react';

import { type BookNote } from '@/modules/book-notes/utils';

const bodyClassName = 'text-[15px] leading-[1.75] text-neutral-400 sm:text-base';
const headingClassName = 'text-[15px] font-normal leading-[1.75] text-neutral-200 sm:text-base';

type BookNotesContentProps = {
  notes: BookNote[];
};

function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="text-neutral-200 underline decoration-neutral-200 underline-offset-[5px] transition-colors hover:text-white hover:decoration-white"
    >
      {children}
    </Link>
  );
}

function statusHint(status: BookNote['metadata']['notesStatus']): string | null {
  if (status === 'Not Started') return 'Notes not started';
  if (status === 'Reading Postponed') return 'Reading postponed';
  return null;
}

function BookNotesContent({ notes }: BookNotesContentProps) {
  return (
    <div className="mx-auto min-h-screen max-w-[35rem] px-6 pt-16 pb-10 sm:pt-24 md:pt-28">
      <div className="mb-12 space-y-4 sm:mb-14">
        <p className="text-[15px] leading-[1.75] text-neutral-500 sm:text-base">
          <TextLink href="/">Home</TextLink>
        </p>
        <h1 className={headingClassName}>Aldy&apos;s book notes</h1>
        <p className={bodyClassName}>
          Notes from books I read. Hoping to read more and learn from them.
        </p>
      </div>

      <ul className="space-y-6">
        {notes.map((note) => {
          const { metadata, slug } = note;
          const isPublished = metadata.notesStatus === 'Published';
          const hint = statusHint(metadata.notesStatus);

          return (
            <li key={slug}>
              {isPublished ? (
                <TextLink href={`/books/${slug}`}>{metadata.title}</TextLink>
              ) : (
                <p className={headingClassName}>{metadata.title}</p>
              )}
              <p className="mt-0.5 text-[15px] leading-[1.75] text-neutral-500 sm:text-base">
                {hint ? `${metadata.author}, ${hint}` : metadata.author}
              </p>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default BookNotesContent;
