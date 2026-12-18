'use client';

import React, { useState } from 'react';
import { LuCheck, LuCopy } from 'react-icons/lu';
import { highlight } from 'sugar-high';

interface CodeBlockProps {
  children: React.ReactNode;
  className?: string;
  'data-language'?: string;
}

function normalizeCodeContent(children: React.ReactNode): string {
  if (typeof children === 'string') return children.replace(/\n$/, '');
  if (Array.isArray(children)) return children.join('').replace(/\n$/, '');
  if (children == null) return '';
  return String(children).replace(/\n$/, '');
}

export function CodeBlock({ children, className, 'data-language': dataLanguage }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);
  const code = normalizeCodeContent(children);

  const language = className?.replace(/language-/, '') || dataLanguage || 'text';
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const highlightedCode = highlight(code);

  return (
    <div className="not-prose group relative my-4 w-full min-w-0 max-w-full overflow-hidden rounded-lg border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-950">
      <div className="flex items-center justify-between border-b border-neutral-200 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-900/70 px-3 py-2">
        <span className="text-xs font-medium text-neutral-600 dark:text-neutral-400 capitalize">
          {language === 'text' ? 'code' : language}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          className="flex items-center gap-1.5 rounded-md border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 px-2 py-1 text-xs font-medium text-neutral-700 dark:text-neutral-300 transition-colors hover:bg-neutral-100 dark:hover:bg-neutral-900 hover:text-neutral-900 dark:hover:text-neutral-100 focus:outline-none focus:ring-2 focus:ring-neutral-400"
          aria-label="Copy code to clipboard"
        >
          {copied ? (
            <>
              <LuCheck className="size-3" />
              Copied!
            </>
          ) : (
            <>
              <LuCopy className="size-3" />
              Copy
            </>
          )}
        </button>
      </div>

      <div className="overflow-x-auto">
        <pre className="m-0 bg-transparent p-3 text-[0.8125rem] leading-relaxed text-neutral-800 dark:text-neutral-200">
          <code
            className={`language-${language} syntax-highlighted block font-mono text-neutral-800 dark:text-neutral-200 before:content-none after:content-none`}
            dangerouslySetInnerHTML={{ __html: highlightedCode }}
          />
        </pre>
      </div>
    </div>
  );
}

interface InlineCodeProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
}

export function InlineCode({ children, ...props }: InlineCodeProps): React.JSX.Element {
  const code = normalizeCodeContent(children);
  const codeHTML = highlight(code);

  return (
    <code
      dangerouslySetInnerHTML={{ __html: codeHTML }}
      {...props}
      className="not-prose rounded bg-neutral-100 dark:bg-neutral-900 px-1.5 py-0.5 font-mono text-[0.875em] text-neutral-900 dark:text-neutral-100 before:content-none after:content-none"
    />
  );
}
