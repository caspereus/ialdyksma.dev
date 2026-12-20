import { MDXRemote } from 'next-mdx-remote/rsc';
import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

import { AI_TERMS_FIGURES } from '@/components/blog/ai-terms-illustration';
import { ARIVA_FIGURES } from '@/components/blog/ariva-illustration';
import { BAHASO_FIGURES } from '@/components/blog/bahaso-illustration';
import { BatchingDemo } from '@/components/blog/batching-demo';
import { BATIK_FIGURES } from '@/components/blog/batik-illustration';
import { CodeBlock, InlineCode } from '@/components/blog/code-block';
import { CODE_PUSH_FIGURES } from '@/components/blog/code-push-illustration';
import { CODEGEN_FIGURES } from '@/components/blog/codegen-illustration';
import { CRYPTO_FIGURES } from '@/components/blog/crypto-illustration';
import { FUTURES_FIGURES } from '@/components/blog/futures-illustration';
import { LIFECYCLE_FIGURES } from '@/components/blog/lifecycle-illustration';
import { PINTU_FIGURES } from '@/components/blog/pintu-illustration';
import { POCK_FIGURES } from '@/components/blog/pock-illustration';
import { POST_FIGURES } from '@/components/blog/post-illustration';
import { RECHARGE_FIGURES } from '@/components/blog/recharge-illustration';
import { ROLES_FIGURES } from '@/components/blog/roles-illustration';
import { UNIVERSAL_FIGURES } from '@/components/blog/universal-illustration';
import { WEB_IMAGE_FIGURES } from '@/components/blog/web-images-illustration';
import CloudinaryImage from '@/components/cloudinary-image';
import { getTocHeadings, slugifyHeading, TOC_MAX_LEVEL, TOC_MIN_LEVEL } from '@/lib/headings';
import { cn } from '@/lib/utils';

const OPTIMIZED_IMAGE_HOSTS = ['res.cloudinary.com'];

function isOptimizedImageSrc(src: string | undefined): boolean {
  if (!src || !src.startsWith('https://')) return false;
  try {
    const host = new URL(src).hostname;
    return OPTIMIZED_IMAGE_HOSTS.some((h) => host === h);
  } catch {
    return false;
  }
}

interface TableProps {
  data: {
    headers: string[];
    rows: string[][];
  };
}

function Table(props: TableProps): React.JSX.Element {
  const { data } = props;
  const headers = data.headers.map((header, index) => (
    <th key={index} scope="col" className="px-6 py-3 text-left font-medium">
      {header}
    </th>
  ));
  const rows = data.rows.map((row, index) => (
    <tr key={index} className="transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800">
      {row.map((cell, cellIndex) => (
        <td key={cellIndex} className="px-6 py-4">
          {cell}
        </td>
      ))}
    </tr>
  ));

  return (
    <div className="my-8 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-neutral-200 dark:divide-neutral-700">
          <thead className="bg-neutral-50 dark:bg-neutral-800/50">
            <tr>{headers}</tr>
          </thead>
          <tbody className="divide-y divide-neutral-200 dark:divide-neutral-700 bg-white dark:bg-neutral-900">
            {rows}
          </tbody>
        </table>
      </div>
    </div>
  );
}

interface CodeProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

function Code({ children, className, ...props }: CodeProps): React.JSX.Element {
  if (className?.includes('language-')) {
    return (
      <code className={className} {...props}>
        {children}
      </code>
    );
  }

  return <InlineCode {...props}>{children}</InlineCode>;
}

interface CustomLinkProps extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

const mdxLinkClassName =
  'text-neutral-900 dark:text-neutral-100 underline decoration-neutral-900 dark:decoration-neutral-100 underline-offset-[5px] transition-opacity hover:opacity-80';

function CustomLink(props: CustomLinkProps): React.JSX.Element {
  const { href, className, children, ...rest } = props;
  const classes = cn(mdxLinkClassName, className);

  if (href.startsWith('/')) {
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  if (href.startsWith('#')) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={classes} {...rest}>
      {children}
    </a>
  );
}

function RoundedImage(): React.JSX.Element {
  // Images are disabled
  return <></>;
}

interface OptimizedImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
}

function OptimizedImage(props: OptimizedImageProps): React.JSX.Element {
  const { src, alt, className = '' } = props;
  const imageClassName =
    `rounded-lg border border-neutral-200 dark:border-neutral-800 shadow-sm my-6 w-full h-auto ${className}`.trim();

  if (isOptimizedImageSrc(src)) {
    return (
      <Image
        src={src}
        alt={alt}
        width={672}
        height={378}
        className={imageClassName}
        sizes="(max-width: 768px) 100vw, 672px"
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={672}
      height={378}
      className={imageClassName}
      loading="lazy"
      unoptimized
    />
  );
}

// Pre component for code blocks (fenced code blocks)
interface PreProps extends React.HTMLAttributes<HTMLPreElement> {
  children: React.ReactElement;
}

function Pre({ children }: PreProps): React.JSX.Element {
  const codeElement = React.Children.only(children) as React.ReactElement<{
    children?: React.ReactNode;
    className?: string;
  }>;

  return (
    <CodeBlock className={codeElement.props.className}>{codeElement.props.children}</CodeBlock>
  );
}

function createMdxComponents(content: string) {
  const tocHeadings = getTocHeadings(content);
  let tocIndex = 0;

  const createHeading = (level: number) => {
    const Heading = ({ children }: { children: React.ReactNode }): React.JSX.Element => {
      const isInToc = level >= TOC_MIN_LEVEL && level <= TOC_MAX_LEVEL;
      const id = isInToc
        ? (tocHeadings[tocIndex]?.id ?? slugifyHeading(String(children)))
        : slugifyHeading(String(children));

      if (isInToc) tocIndex += 1;

      const headingClasses = {
        1: 'mt-10 mb-4 text-lg font-medium leading-snug text-neutral-900 dark:text-neutral-100 sm:text-xl scroll-mt-20',
        2: 'mt-10 mb-4 text-base font-medium leading-snug text-neutral-900 dark:text-neutral-100 sm:text-lg scroll-mt-20',
        3: 'mt-8 mb-3 text-[15px] font-medium leading-[1.75] text-neutral-800 dark:text-neutral-200 sm:text-base scroll-mt-20',
        4: 'mt-6 mb-2 text-[15px] font-normal leading-[1.75] text-neutral-700 dark:text-neutral-300 sm:text-base scroll-mt-20',
        5: 'mt-6 mb-2 text-[15px] font-normal leading-[1.75] text-neutral-700 dark:text-neutral-300 sm:text-base scroll-mt-20',
        6: 'mt-6 mb-2 text-[15px] font-normal leading-[1.75] text-neutral-700 dark:text-neutral-300 sm:text-base scroll-mt-20',
      };

      return React.createElement(
        `h${level}`,
        {
          id,
          className: `${headingClasses[level as keyof typeof headingClasses]}`,
        },
        children,
      );
    };

    Heading.displayName = `Heading${level}`;
    return Heading;
  };

  return {
    h1: createHeading(1),
    h2: createHeading(2),
    h3: createHeading(3),
    h4: createHeading(4),
    h5: createHeading(5),
    h6: createHeading(6),
    Image: RoundedImage,
    img: OptimizedImage,
    a: CustomLink,
    code: Code,
    pre: Pre,
    Table,
    CloudinaryImage: CloudinaryImageWrapper,
    BatchingDemo,
    ...POST_FIGURES,
    ...CRYPTO_FIGURES,
    ...UNIVERSAL_FIGURES,
    ...RECHARGE_FIGURES,
    ...CODEGEN_FIGURES,
    ...WEB_IMAGE_FIGURES,
    ...BAHASO_FIGURES,
    ...CODE_PUSH_FIGURES,
    ...PINTU_FIGURES,
    ...FUTURES_FIGURES,
    ...POCK_FIGURES,
    ...BATIK_FIGURES,
    ...AI_TERMS_FIGURES,
    ...ARIVA_FIGURES,
    ...ROLES_FIGURES,
    ...LIFECYCLE_FIGURES,
  };
}

function CloudinaryImageWrapper(
  props: React.ComponentProps<typeof CloudinaryImage>,
): React.JSX.Element {
  return <CloudinaryImage {...props} />;
}

// Native Markdown table elements styling
function TableRoot(props: React.HTMLAttributes<HTMLTableElement>): React.JSX.Element {
  const { className = '', ...rest } = props;
  return (
    <div className="my-8 overflow-hidden rounded-xl border border-neutral-200 dark:border-neutral-800">
      <div className="overflow-x-auto">
        <table
          className={`min-w-full divide-y divide-neutral-200 dark:divide-neutral-700 ${className}`}
          {...rest}
        />
      </div>
    </div>
  );
}

function Thead(props: React.HTMLAttributes<HTMLTableSectionElement>): React.JSX.Element {
  const { className = '', ...rest } = props;
  return <thead className={`bg-neutral-50 dark:bg-neutral-800/50 ${className}`} {...rest} />;
}

function Tbody(props: React.HTMLAttributes<HTMLTableSectionElement>): React.JSX.Element {
  const { className = '', ...rest } = props;
  return (
    <tbody
      className={`divide-y divide-neutral-200 dark:divide-neutral-700 bg-white dark:bg-neutral-900 ${className}`}
      {...rest}
    />
  );
}

function Tr(props: React.HTMLAttributes<HTMLTableRowElement>): React.JSX.Element {
  const { className = '', ...rest } = props;
  return (
    <tr
      className={`transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-800 ${className}`}
      {...rest}
    />
  );
}

function Th(props: React.ThHTMLAttributes<HTMLTableCellElement>): React.JSX.Element {
  const { className = '', ...rest } = props;
  return <th className={`px-6 py-3 text-left font-medium ${className}`} {...rest} />;
}

function Td(props: React.TdHTMLAttributes<HTMLTableCellElement>): React.JSX.Element {
  const { className = '', ...rest } = props;
  return <td className={`px-6 py-4 ${className}`} {...rest} />;
}

export function CustomMDX(props: React.ComponentProps<typeof MDXRemote>) {
  const source = typeof props.source === 'string' ? props.source : '';
  const mdxComponents = createMdxComponents(source);

  return (
    <article className="blog-content">
      <MDXRemote
        {...props}
        components={{
          ...mdxComponents,
          table: TableRoot,
          thead: Thead,
          tbody: Tbody,
          tr: Tr,
          th: Th,
          td: Td,
          ...props.components,
        }}
        options={{
          // Author-controlled repo content; allow JSX prop expressions (e.g. width={672})
          blockJS: false,
          blockDangerousJS: true,
          mdxOptions: {
            development: process.env.NODE_ENV === 'development',
          },
        }}
      />
    </article>
  );
}
