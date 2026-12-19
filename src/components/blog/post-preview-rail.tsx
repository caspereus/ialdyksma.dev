'use client';

import { useEffect, useMemo, useState } from 'react';

import { PreviewRail, type PreviewRailItem } from '@/components/preview-rail';
import { getTocHeadings, TOC_SCROLL_OFFSET, type TocHeading } from '@/lib/headings';
import { cn } from '@/lib/utils';

type BlogPostPreviewRailProps = {
  content: string;
  className?: string;
};

function headingsToItems(headings: TocHeading[]): PreviewRailItem[] {
  return headings.map((heading) => ({
    id: heading.id,
    label: heading.title,
    href: `#${heading.id}`,
  }));
}

function getActiveHeadingId(headings: TocHeading[]): string {
  if (headings.length === 0) return '';

  let activeId = headings[0].id;

  for (const heading of headings) {
    const el = document.getElementById(heading.id);
    if (!el) continue;

    if (el.getBoundingClientRect().top <= TOC_SCROLL_OFFSET) {
      activeId = heading.id;
    } else {
      break;
    }
  }

  return activeId;
}

export function BlogPostPreviewRail({ content, className }: BlogPostPreviewRailProps) {
  const headings = useMemo(() => getTocHeadings(content), [content]);
  const items = useMemo(() => headingsToItems(headings), [headings]);
  const [activeId, setActiveId] = useState(items[0]?.id ?? '');

  useEffect(() => {
    if (items.length === 0) return;

    const updateActive = () => {
      setActiveId(getActiveHeadingId(headings));
    };

    updateActive();
    window.addEventListener('scroll', updateActive, { passive: true });
    window.addEventListener('resize', updateActive);

    return () => {
      window.removeEventListener('scroll', updateActive);
      window.removeEventListener('resize', updateActive);
    };
  }, [headings, items.length]);

  if (items.length < 2) return null;

  return (
    <aside
      className={cn(
        'pointer-events-none absolute -left-24 top-0 hidden h-full lg:block',
        className,
      )}
    >
      <div className="pointer-events-auto sticky top-28">
        <PreviewRail
          items={items}
          activeId={activeId}
          onActiveChange={setActiveId}
          className="min-h-0 w-auto"
          railClassName="w-10"
          previewClassName="w-56 max-w-[14rem]"
          renderPreview={(item) => (
            <div className="rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white/95 dark:bg-neutral-900/95 px-3.5 py-3 shadow-lg backdrop-blur-sm">
              <p className="text-sm font-medium leading-snug text-neutral-900 dark:text-neutral-100">
                {item.label}
              </p>
            </div>
          )}
        />
      </div>
    </aside>
  );
}
