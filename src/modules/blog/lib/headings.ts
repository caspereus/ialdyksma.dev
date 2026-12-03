export type TocHeading = {
  id: string;
  title: string;
  level: number;
  depth: number;
};

export const TOC_MIN_LEVEL = 2;
export const TOC_MAX_LEVEL = 4;
export const TOC_SCROLL_OFFSET = 80;

export function slugifyHeading(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .trim()
    .replace(/\s+/g, '-')
    .replace(/&/g, '-and-')
    .replace(/[^\w-]+/g, '')
    .replace(/-+/g, '-');
}

function stripMarkdownInline(text: string): string {
  return text
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .trim();
}

export function getTocHeadings(content: string): TocHeading[] {
  const slugCounts = new Map<string, number>();
  const headings: TocHeading[] = [];
  let inCodeBlock = false;

  for (const line of content.split('\n')) {
    if (line.trim().startsWith('```')) {
      inCodeBlock = !inCodeBlock;
      continue;
    }

    if (inCodeBlock) continue;

    const match = line.match(/^(#{2,4})\s+(.+)$/);
    if (!match) continue;

    const level = match[1].length;
    const title = stripMarkdownInline(match[2]);
    const baseSlug = slugifyHeading(title);
    const count = slugCounts.get(baseSlug) ?? 0;
    slugCounts.set(baseSlug, count + 1);

    headings.push({
      id: count === 0 ? baseSlug : `${baseSlug}-${count}`,
      title,
      level,
      depth: level - TOC_MIN_LEVEL,
    });
  }

  return headings;
}

export function getTocIndentClass(depth: number): string {
  if (depth <= 0) return '';
  if (depth === 1) return 'pl-4';
  if (depth === 2) return 'pl-7';
  return 'pl-10';
}
