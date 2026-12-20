'use client';

import { useMemo, useState } from 'react';

import { formatDate } from '@/lib/blog';
import { type Contributions } from '@/lib/contributions';
import { cn } from '@/lib/utils';

type Day = Contributions['days'][number];

type Cell = Day & { column: number; row: number; level: number };

// In units of the drawing, which scales to the width of the page
const SIZE = 10;
const STEP = 12.5;
const HEIGHT = 6 * STEP + SIZE;

// From no contributions to the most, in the grey and the blue of the illustrations
const LEVELS = [
  'fill-neutral-200/70 dark:fill-neutral-800',
  'fill-[color-mix(in_oklab,hsl(var(--background)),hsl(var(--primary))_30%)]',
  'fill-[color-mix(in_oklab,hsl(var(--background)),hsl(var(--primary))_52%)]',
  'fill-[color-mix(in_oklab,hsl(var(--background)),hsl(var(--primary))_76%)]',
  'fill-primary',
];

const WEEKDAYS = [
  { name: 'Mon', row: 1 },
  { name: 'Wed', row: 3 },
  { name: 'Fri', row: 5 },
];

// A month label needs about this many columns before the next one can start
const MIN_LABEL_GAP = 3;

/** Places every day in a column per week, starting on Sunday, and gives it one of the levels. */
function getCells(days: Day[]): Cell[] {
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  // Each level holds about a quarter of the active days, so one very busy day doesn't fade the rest
  const counts = days
    .map((day) => day.count)
    .filter((count) => count > 0)
    .toSorted((a, b) => a - b);
  const limits = [0.25, 0.5, 0.75].map((part) => counts[Math.floor(counts.length * part)]);

  return days.map((day, index) => ({
    ...day,
    column: Math.floor((index + offset) / 7),
    row: (index + offset) % 7,
    level: day.count === 0 ? 0 : 1 + limits.filter((limit) => day.count > limit).length,
  }));
}

const monthName = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });

/** The column where each new month starts, skipping labels that would collide. */
function getMonthLabels(cells: Cell[], columns: number) {
  const labels: { column: number; month: string }[] = [];
  let previous = '';

  cells.forEach(({ date, column, row }, index) => {
    // A column belongs to the month of its first day
    if (row !== 0 && index !== 0) return;
    const month = monthName(date);
    if (month === previous) return;
    previous = month;

    const last = labels.at(-1);
    // The first month is often only a few days long, so the next one replaces it
    if (last && column - last.column < MIN_LABEL_GAP) labels.pop();
    // A label at the very end would stick out
    if (column <= columns - MIN_LABEL_GAP) labels.push({ column, month });
  });

  return labels;
}

function getLongestStreak(days: Day[]) {
  let longest = 0;
  let current = 0;

  for (const day of days) {
    current = day.count > 0 ? current + 1 : 0;
    longest = Math.max(longest, current);
  }

  return longest;
}

const describe = ({ count, date }: Day) =>
  `${count === 0 ? 'No' : count} ${count === 1 ? 'contribution' : 'contributions'} on ${formatDate(date)}`;

/** A year of contributions, one square per day, as on a GitHub profile. */
export function ContributionCalendar({ total, days }: Contributions) {
  const [activeDay, setActiveDay] = useState<Day | null>(null);

  const { cells, width, labels } = useMemo(() => {
    const cells = getCells(days);
    const columns = cells[cells.length - 1].column + 1;
    return {
      cells,
      width: (columns - 1) * STEP + SIZE,
      labels: getMonthLabels(cells, columns),
    };
  }, [days]);
  const activeDays = days.filter((day) => day.count > 0).length;

  return (
    <div className="text-xs">
      {/* The weekdays have no room on phones */}
      <div className="sm:pl-8">
        <div aria-hidden="true" className="relative mb-1.5 h-4">
          {labels.map(({ column, month }) => (
            <div
              key={column}
              // Every other month on phones, where there is no room for all
              className="absolute max-sm:even:hidden"
              style={{ left: `${((column * STEP) / width) * 100}%` }}
            >
              {month}
            </div>
          ))}
        </div>
        <div className="relative">
          <div aria-hidden="true" className="absolute inset-y-0 -left-8 max-sm:hidden">
            {WEEKDAYS.map(({ name, row }) => (
              <div
                key={name}
                className="absolute -translate-y-1/2 leading-none"
                style={{ top: `${((row * STEP + SIZE / 2) / HEIGHT) * 100}%` }}
              >
                {name}
              </div>
            ))}
          </div>
          <svg
            role="img"
            aria-label={`${total} GitHub contributions in the last year, by day`}
            viewBox={`0 0 ${width} ${HEIGHT}`}
            className="block h-auto w-full overflow-visible"
            onPointerLeave={() => setActiveDay(null)}
          >
            {cells.map((cell) => (
              <rect
                key={cell.date}
                x={cell.column * STEP}
                y={cell.row * STEP}
                width={SIZE}
                height={SIZE}
                rx={2}
                className={cn(
                  LEVELS[cell.level],
                  'hover:stroke-neutral-900 dark:hover:stroke-neutral-100',
                )}
                onPointerEnter={() => setActiveDay(cell)}
              />
            ))}
          </svg>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="tabular-nums">
          {activeDay
            ? describe(activeDay)
            : `${activeDays} active days · longest streak ${getLongestStreak(days)} days`}
        </p>
        <div aria-hidden="true" className="flex items-center gap-1.5">
          Less
          <svg viewBox={`0 0 ${4 * STEP + SIZE} ${SIZE}`} className="h-2.5 w-auto">
            {LEVELS.map((level, i) => (
              <rect key={level} x={i * STEP} width={SIZE} height={SIZE} rx={2} className={level} />
            ))}
          </svg>
          More
        </div>
      </div>
    </div>
  );
}
