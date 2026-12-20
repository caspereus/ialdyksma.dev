'use client';

import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { type KeyboardEvent, type RefObject, useEffect, useRef, useState } from 'react';
import { LuSearch, LuX } from 'react-icons/lu';

import { StackedRowLink } from '@/components/list';
import { formatDate } from '@/lib/blog';
import { EASE_OUT, SPRING_LAYOUT } from '@/lib/ease';
import { cn } from '@/lib/utils';

const SEARCH_DELAY_MS = 150; // Browsers limit how often the URL can change

export type WritingItem = {
  slug: string;
  title: string;
  publishedAt: string;
  topics: string[];
  isNew: boolean;
};

type WritingListProps = {
  posts: WritingItem[];
  topic?: string | null;
  query?: string;
};

function topicLabel(topic: string) {
  return topic === 'ai' ? 'AI' : topic.charAt(0).toUpperCase() + topic.slice(1);
}

function writingHref(topic: string | null, query: string) {
  const params = new URLSearchParams();
  if (query) params.set('q', query);
  if (topic) params.set('topic', topic);
  const search = params.toString();
  return search ? `/writing?${search}` : '/writing';
}

/** Whether the title has every word of the query, in any order. */
function matchesQuery(title: string, query: string) {
  const lowerTitle = title.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .every((word) => lowerTitle.includes(word));
}

/**
 * The search text. It filters at once and reaches the URL a moment later, and follows the
 * URL when that changes some other way, such as the back button.
 */
function useSearchQuery(urlQuery: string) {
  const [value, setValue] = useState(urlQuery);
  const savedRef = useRef(urlQuery);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  useEffect(() => {
    if (urlQuery === savedRef.current) return; // Our own change coming back
    savedRef.current = urlQuery;
    setValue(urlQuery);
  }, [urlQuery]);

  function save(next: string) {
    clearTimeout(timerRef.current);
    const query = next.trim();
    const params = new URLSearchParams(window.location.search);
    if (window.location.pathname !== '/writing' || (params.get('q') ?? '') === query) return;
    savedRef.current = query;
    window.history.replaceState(null, '', writingHref(params.get('topic'), query));
  }

  function change(next: string) {
    setValue(next);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => save(next), SEARCH_DELAY_MS);
  }

  return { value, change, save };
}

/** Focuses the input on "/", unless the key is being typed into a field. */
function useSlashToFocus(inputRef: RefObject<HTMLInputElement | null>) {
  useEffect(() => {
    function handleKeyDown(event: globalThis.KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target;
      if (target instanceof Element && target.closest('input, textarea, select, [contenteditable]'))
        return;
      event.preventDefault();
      inputRef.current?.focus();
      inputRef.current?.select();
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inputRef]);
}

type SearchInputProps = {
  inputRef: RefObject<HTMLInputElement | null>;
  value: string;
  onChange: (value: string) => void;
};

function SearchInput({ inputRef, value, onChange }: SearchInputProps) {
  return (
    <div className="group relative mb-4">
      <LuSearch
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 transition duration-200 ease-out group-focus-within:scale-110 group-focus-within:text-neutral-900 motion-reduce:transition-none dark:group-focus-within:text-neutral-100"
      />
      <input
        ref={inputRef}
        type="search"
        aria-label="Search posts by title"
        aria-keyshortcuts="/"
        placeholder="Search posts"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="block w-full rounded-lg border border-neutral-200 bg-transparent py-2 pl-9 pr-11 text-base text-neutral-900 outline-none transition-colors placeholder:text-neutral-500 focus:border-neutral-900 dark:border-neutral-800 dark:text-neutral-100 dark:placeholder:text-neutral-400 dark:focus:border-neutral-100 [&::-webkit-search-cancel-button]:hidden"
      />
      {/* The shortcut hint gives way to the clear button once there is something to clear */}
      <kbd
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute right-3 top-1/2 hidden size-5 -translate-y-1/2 items-center justify-center rounded border border-neutral-200 font-sans text-xs transition duration-150 ease-out group-focus-within:scale-75 group-focus-within:opacity-0 motion-reduce:transition-none dark:border-neutral-800 sm:flex',
          value && 'scale-75 opacity-0',
        )}
      >
        /
      </kbd>
      <button
        type="button"
        aria-label="Clear search"
        disabled={!value}
        onClick={() => {
          onChange('');
          inputRef.current?.focus();
        }}
        className={cn(
          'absolute right-1.5 top-1/2 flex size-8 -translate-y-1/2 items-center justify-center rounded-md transition duration-150 ease-out hover:text-neutral-900 active:scale-90 motion-reduce:transition-none dark:hover:text-neutral-100',
          !value && 'pointer-events-none scale-75 opacity-0',
        )}
      >
        <LuX aria-hidden="true" className="size-4" />
      </button>
    </div>
  );
}

export function WritingList({ posts, topic = null, query: urlQuery = '' }: WritingListProps) {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const resultsRef = useRef<HTMLUListElement>(null);
  const search = useSearchQuery(urlQuery);
  useSlashToFocus(inputRef);

  const query = search.value.trim();
  const topics = [...new Set(posts.flatMap((post) => post.topics))].sort();
  // An unknown topic in the URL shows every post
  const activeTopic = topic && topics.includes(topic) ? topic : null;
  const matching = posts.filter(
    (post) =>
      (!activeTopic || post.topics.includes(activeTopic)) && matchesQuery(post.title, query),
  );

  /** Arrows move between the input and the results, Escape steps back out. */
  function handleKeyDown(event: KeyboardEvent) {
    // Enter and the arrows belong to the input method while it is composing
    if (event.nativeEvent.isComposing || event.metaKey || event.ctrlKey || event.altKey) return;

    const input = inputRef.current;
    const links = [...(resultsRef.current?.querySelectorAll('a') ?? [])];
    const index = links.findIndex((link) => link === document.activeElement);
    const inInput = event.target === input;
    if (!inInput && index === -1) return;

    if (event.key === 'ArrowDown') {
      links[index + 1]?.focus();
    } else if (event.key === 'ArrowUp' && !inInput) {
      (links[index - 1] ?? input)?.focus();
    } else if (event.key === 'Escape') {
      if (!inInput) input?.focus();
      else if (search.value) search.change('');
      else input?.blur();
    } else if (event.key === 'Enter' && inInput && query && matching[0]) {
      search.save(search.value); // So that going back returns to these results
      router.push(`/blog/${matching[0].slug}`);
    } else {
      return;
    }
    event.preventDefault();
  }

  return (
    <MotionConfig reducedMotion="user">
      <div onKeyDown={handleKeyDown}>
        <SearchInput inputRef={inputRef} value={search.value} onChange={search.change} />

        <nav aria-label="Filter by topic" className="mb-6">
          <ul className="flex flex-wrap gap-2 text-sm">
            {[null, ...topics].map((item) => {
              const isActive = item === activeTopic;
              return (
                <li key={item ?? 'all'}>
                  <Link
                    href={writingHref(item, query)}
                    scroll={false}
                    aria-current={isActive ? 'true' : undefined}
                    className={cn(
                      'relative block rounded-full border px-3 py-1.5 transition-colors',
                      isActive
                        ? 'border-transparent text-white dark:text-neutral-900'
                        : 'border-neutral-200 hover:border-neutral-400 hover:text-neutral-900 dark:border-neutral-800 dark:hover:border-neutral-600 dark:hover:text-neutral-100',
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="active-topic"
                        layoutDependency={activeTopic}
                        transition={SPRING_LAYOUT}
                        style={{ borderRadius: 9999 }}
                        className="absolute -inset-px bg-neutral-900 dark:bg-neutral-100"
                      />
                    )}
                    <span className="relative">{item ? topicLabel(item) : 'All'}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <p role="status" className={matching.length > 0 ? 'sr-only' : 'py-3'}>
          {matching.length > 0
            ? `${matching.length} ${matching.length === 1 ? 'post' : 'posts'}`
            : 'No posts found. Try another word or topic.'}
        </p>

        <ul ref={resultsRef}>
          <AnimatePresence initial={false}>
            {matching.map((post) => (
              <motion.li
                key={post.slug}
                layout="position"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
              >
                <StackedRowLink
                  href={`/blog/${post.slug}`}
                  title={post.title}
                  meta={formatDate(post.publishedAt)}
                  isNew={post.isNew}
                />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </MotionConfig>
  );
}

/** The list for the `q` and `topic` in the URL, so a filtered view can be linked to. */
export function FilteredWritingList({ posts }: { posts: WritingItem[] }) {
  const searchParams = useSearchParams();

  return (
    <WritingList
      posts={posts}
      topic={searchParams.get('topic')}
      query={searchParams.get('q')?.trim() ?? ''}
    />
  );
}
