import fs from 'fs';
import path from 'path';

import readingDuration from 'reading-duration';

import {
  type BaseMetadata,
  type BlogMetadata,
  type CaseStudyMetadata,
  type MDXPost,
} from '@/lib/blog';

// ==============================================
// MDX File Processing Core Functions
// ==============================================

/**
 * Gets all MDX files from a directory
 */
function getMDXFiles(dir: string): string[] {
  return fs.readdirSync(dir).filter((file) => path.extname(file) === '.mdx');
}

/**
 * Reads and parses an MDX file
 */
function readMDXFile<T extends BaseMetadata>(filePath: string) {
  const rawContent = fs.readFileSync(filePath, 'utf-8');
  return parseFrontFormatter<T>(rawContent);
}

/**
 * Parses front matter and content from MDX file
 */
function parseFrontFormatter<T extends BaseMetadata>(
  fileContent: string,
): { metadata: T; content: string } {
  // Extract front matter section
  const frontFormatter = /---\s*([\s\S]*?)\s*---/;
  const match = frontFormatter.exec(fileContent);
  const frontMatterBlock = match![1];
  const content = fileContent.replace(frontFormatter, '').trim();

  // Parse front matter into metadata
  const frontMatterLines = frontMatterBlock.trim().split('\n');
  const metadata: Partial<T> = {} as Partial<T>;
  metadata.duration = readingDuration(frontMatterBlock, { emoji: false });

  // Process each line of front matter
  frontMatterLines.forEach((line) => {
    const [key, ...valueArr] = line.split(': ');
    let value = valueArr.join(': ').trim();
    value = value.replace(/^['"](.*)['"]$/, '$1'); // Remove quotes if present

    if (key.trim() === 'topics') {
      metadata.topics = value.split('|').map((category) => category.trim());
    } else {
      const trimmedKey = key.trim() as keyof T;
      metadata[trimmedKey] = value as T[keyof T];
    }
  });

  return { metadata: metadata as T, content };
}

/**
 * Processes all MDX files in a directory and returns sorted posts
 */
function getMDXData<T extends BaseMetadata>(dir: string): MDXPost<T>[] {
  const mdxFiles = getMDXFiles(dir);

  const files = mdxFiles.map((file) => {
    const { metadata, content } = readMDXFile<T>(path.join(dir, file));
    const slug = path.basename(file, path.extname(file));
    return { metadata, slug, content };
  });

  // Sort by publish date, newest first
  return files.sort(
    (a, b) =>
      new Date(b.metadata.publishedAt).valueOf() - new Date(a.metadata.publishedAt).valueOf(),
  );
}

// ==============================================
// Public API Functions
// ==============================================

/**
 * Gets all blog posts sorted by publish date
 */
export function getBlogPosts(): MDXPost<BlogMetadata>[] {
  const blogDir = path.join(process.cwd(), 'src', 'content', 'posts');
  return getMDXData<BlogMetadata>(blogDir);
}

/**
 * Gets all case studies sorted by publish date
 */
export function getCaseStudies(): MDXPost<CaseStudyMetadata>[] {
  const caseStudyDir = path.join(process.cwd(), 'src', 'content', 'case-studies');
  return getMDXData<CaseStudyMetadata>(caseStudyDir);
}
