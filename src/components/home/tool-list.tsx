'use client';

import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import { EASE_OUT, SPRING_LAYOUT } from '@/lib/ease';
import { useHoverCapable } from '@/lib/use-hover-capable';
import { cn } from '@/lib/utils';

export type Tool = {
  name: string;
  href: string;
  thumbnail: string; // A 16:10 capture of the website
};

const CARD_WIDTH = 280;
const CARD_HEIGHT = 175;
const CARD_GAP = 10;

type Preview = { name: string; x: number };

type ToolListProps = {
  tools: Tool[];
  linkClassName?: string;
};

/** Links to each tool. Hovering or focusing one shows its website above the list. */
export function ToolList({ tools, linkClassName }: ToolListProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const canHover = useHoverCapable();
  const [preview, setPreview] = useState<Preview | null>(null);
  const isOpen = preview !== null;

  const show = (name: string, link: HTMLElement) => {
    const list = listRef.current;
    if (!list) return;
    const listBox = list.getBoundingClientRect();
    const linkBox = link.getBoundingClientRect();
    // Starts at the link, but never sticks out of the column
    const maxX = Math.max(0, listBox.width - CARD_WIDTH);
    setPreview({ name, x: Math.min(linkBox.left - listBox.left, maxX) });
  };
  const hide = () => setPreview(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <div className="relative">
      <ul ref={listRef} onPointerLeave={hide} className="flex flex-wrap gap-y-2">
        {tools.map(({ name, href }) => (
          <li key={name} className="after:mx-3 after:content-['·'] last:after:content-none">
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className={linkClassName}
              onPointerEnter={(event) => {
                if (canHover) show(name, event.currentTarget);
              }}
              onFocus={(event) => {
                if (event.currentTarget.matches(':focus-visible')) show(name, event.currentTarget);
              }}
              onBlur={hide}
            >
              {name}
            </a>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {preview && (
          <motion.div
            aria-hidden="true"
            // Above the whole list, so it never covers the other links
            className="pointer-events-none absolute left-0 z-50 origin-bottom overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100 shadow-xl dark:border-neutral-800 dark:bg-neutral-900"
            style={{ width: CARD_WIDTH, height: CARD_HEIGHT, top: -CARD_HEIGHT - CARD_GAP }}
            initial={{ opacity: 0, scale: reduce ? 1 : 0.96, x: preview.x }}
            animate={{ opacity: 1, scale: 1, x: preview.x }}
            exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
            transition={
              reduce
                ? { duration: 0 }
                : { ...SPRING_LAYOUT, opacity: { duration: 0.15, ease: EASE_OUT } }
            }
          >
            {/* All of them load with the first preview, so moving to the next link is instant */}
            {tools.map(({ name, thumbnail }) => (
              <Image
                key={name}
                src={thumbnail}
                alt=""
                fill
                loading="eager"
                sizes={`${CARD_WIDTH}px`}
                className={cn(
                  'object-cover object-top transition-opacity duration-150 motion-reduce:transition-none',
                  name === preview.name ? 'opacity-100' : 'opacity-0',
                )}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
