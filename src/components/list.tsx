import Link from 'next/link';
import React from 'react';

import { NewMark } from '@/components/new-mark';

export const columnClassName = 'mx-auto w-full max-w-[35rem] px-6';

export function SectionLabel({
  children,
  action,
}: {
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm text-neutral-600 dark:text-neutral-400">
      <h2>{children}</h2>
      {action}
    </div>
  );
}

type RowProps = {
  href: string;
  title: string;
  meta?: string;
  isNew?: boolean;
  stacked?: boolean; // Meta below the title instead of beside it
};

/** Title over meta, with the "New" mark at the right edge. The whole item highlights. */
export function StackedRowLink({ href, title, meta, isNew }: Omit<RowProps, 'stacked'>) {
  return (
    <Link
      href={href}
      className="-mx-3 flex items-center justify-between gap-6 rounded-lg px-3 py-3 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900 focus-visible:bg-neutral-100 dark:focus-visible:bg-neutral-900"
    >
      <div className="flex flex-col gap-1">
        <span className="font-medium text-neutral-900 dark:text-neutral-100">{title}</span>
        {meta && <span className="text-sm text-neutral-600 dark:text-neutral-400">{meta}</span>}
      </div>
      {isNew && <NewMark className="-my-1 self-center" />}
    </Link>
  );
}

export function Row({ href, title, meta, isNew, stacked }: RowProps) {
  if (stacked) {
    // Stacked rows are separated by space alone
    return (
      <li>
        <StackedRowLink href={href} title={title} meta={meta} isNew={isNew} />
      </li>
    );
  }

  return (
    <li className="border-t border-neutral-200 dark:border-neutral-800">
      <Link
        href={href}
        className="group flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
      >
        <span className="font-medium text-neutral-900 underline-offset-[5px] group-hover:underline dark:text-neutral-100">
          {title}
        </span>
        {(isNew || meta) && (
          <span className="flex shrink-0 items-baseline gap-3 text-sm text-neutral-600 dark:text-neutral-400">
            {isNew && <NewMark className="-my-1 self-center" />}
            {meta}
          </span>
        )}
      </Link>
    </li>
  );
}
