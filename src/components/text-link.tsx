import Link from 'next/link';
import { type ReactNode } from 'react';

export const linkClassName =
  'text-neutral-900 dark:text-neutral-100 underline decoration-neutral-300 dark:decoration-neutral-700 underline-offset-[5px] transition-colors hover:decoration-neutral-900 dark:hover:decoration-neutral-100';

/** An underlined link. Other sites open in a new tab. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  if (href.startsWith('http')) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={linkClassName}>
        {children}
      </a>
    );
  }

  // Not pages of the app, so the router can't open them
  if (href.startsWith('mailto:') || href.endsWith('.xml')) {
    return (
      <a href={href} className={linkClassName}>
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
