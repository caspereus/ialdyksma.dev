'use client';

import { useState } from 'react';
import { FaLinkedinIn, FaXTwitter } from 'react-icons/fa6';
import { LuCheck, LuLink } from 'react-icons/lu';

import { SITE_URL, TWITTER_HANDLE } from '@/lib/site';
import { cn } from '@/lib/utils';

type ShareLinksProps = {
  /** Path of the page, e.g. `/blog/my-post` */
  path: string;
  title: string;
  className?: string;
};

const buttonClassName =
  'inline-flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 transition-colors hover:text-neutral-900 dark:hover:text-neutral-100 hover:border-neutral-400 dark:hover:border-neutral-600';

/**
 * Share a page to X and LinkedIn, or copy its link. Both networks read the
 * Open Graph / Twitter card tags of the shared URL for the preview.
 */
export function ShareLinks({ path, title, className }: ShareLinksProps) {
  const [copied, setCopied] = useState(false);
  const url = `${SITE_URL}${path}`;

  const xHref = `https://twitter.com/intent/tweet?${new URLSearchParams({
    text: title,
    url,
    via: TWITTER_HANDLE.replace('@', ''),
  })}`;
  const linkedInHref = `https://www.linkedin.com/sharing/share-offsite/?${new URLSearchParams({ url })}`;

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the two share links still work
    }
  };

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <span className="mr-1 text-sm text-neutral-600 dark:text-neutral-400">Share</span>
      <a
        href={xHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on X"
        className={buttonClassName}
      >
        <FaXTwitter aria-hidden size={14} />
      </a>
      <a
        href={linkedInHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Share on LinkedIn"
        className={buttonClassName}
      >
        <FaLinkedinIn aria-hidden size={14} />
      </a>
      <button type="button" onClick={copyLink} aria-label="Copy link" className={buttonClassName}>
        {copied ? <LuCheck aria-hidden size={14} /> : <LuLink aria-hidden size={14} />}
      </button>
      <span role="status" className="sr-only">
        {copied ? 'Link copied' : ''}
      </span>
    </div>
  );
}
