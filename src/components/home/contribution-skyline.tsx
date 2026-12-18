'use client';

import { useMemo, useState } from 'react';

import { createPixelArt, mix, type RGB } from '@/components/home/pixel-art';
import { PixelLogo } from '@/components/home/pixel-logo';
import { formatDate } from '@/lib/blog';
import { type Contributions } from '@/lib/contributions';

type Day = Contributions['days'][number];

type Week = { start: string; count: number };

const ROWS = 14; // Cubes in the tower of the busiest week
const DEPTH = 2;
const BOTTOM: RGB = [4, 120, 87];
const TOP: RGB = [110, 231, 183];

// A month label needs about this many columns before the next one can start
const MIN_LABEL_GAP = 3;

/** Adds the days up to weeks that start on Sunday, as GitHub shows them. */
function getWeeks(days: Day[]) {
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks: Week[] = [];

  days.forEach(({ date, count }, index) => {
    const column = Math.floor((index + offset) / 7);
    weeks[column] ??= { start: date, count: 0 };
    weeks[column].count += count;
  });

  return weeks;
}

/** One tower per week, taller the more contributions it has. Any contribution gets a cube. */
function createSkyline(weeks: Week[]) {
  const busiest = Math.max(1, ...weeks.map((week) => week.count));
  const heights = weeks.map((week) => Math.ceil((week.count / busiest) * ROWS));

  return createPixelArt(weeks.length, ROWS, (column, row) => {
    const level = ROWS - 1 - row;
    if (level >= heights[column]) return undefined;
    return { color: mix(BOTTOM, TOP, level / (ROWS - 1)), depth: DEPTH };
  });
}

const monthName = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });

/** The column where each new month starts, skipping labels that would collide. */
function getMonthLabels(weeks: Week[]) {
  const labels: { column: number; month: string }[] = [];
  let previous = '';

  weeks.forEach(({ start }, column) => {
    const month = monthName(start);
    if (month === previous) return;
    previous = month;

    const last = labels.at(-1);
    // The first month is often only a few days long, so the next one replaces it
    if (last && column - last.column < MIN_LABEL_GAP) labels.pop();
    // A label at the very end would stick out
    if (column <= weeks.length - MIN_LABEL_GAP) labels.push({ column, month });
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

const describe = ({ count, start }: Week) =>
  `${count === 0 ? 'No' : count} ${count === 1 ? 'contribution' : 'contributions'} in the week of ${formatDate(start)}`;

export function ContributionSkyline({ total, days }: Contributions) {
  const [activeWeek, setActiveWeek] = useState<Week | null>(null);

  const { weeks, skyline, labels } = useMemo(() => {
    const weeks = getWeeks(days);
    return { weeks, skyline: createSkyline(weeks), labels: getMonthLabels(weeks) };
  }, [days]);
  const activeDays = days.filter((day) => day.count > 0).length;

  return (
    <div>
      <div
        role="img"
        aria-label={`${total} GitHub contributions in the last year, by week`}
        onPointerLeave={() => setActiveWeek(null)}
      >
        <PixelLogo logo={skyline} className="block h-auto w-full">
          {/* The whole height of a week reacts, not only its tower */}
          {weeks.map((week, column) => (
            <rect
              key={week.start}
              x={column}
              width={1}
              height={skyline.height}
              stroke="none"
              className="fill-transparent hover:fill-neutral-900/15 dark:hover:fill-neutral-100/20"
              onPointerEnter={() => setActiveWeek(week)}
            />
          ))}
        </PixelLogo>
      </div>
      <div aria-hidden="true" className="relative mt-2 h-4 text-xs">
        {labels.map(({ column, month }) => (
          <div
            key={column}
            // Every other month on phones, where there is no room for all
            className="absolute max-sm:even:hidden"
            style={{ left: `${(column / skyline.width) * 100}%` }}
          >
            {month}
          </div>
        ))}
      </div>

      <p className="mt-4 text-xs tabular-nums">
        {activeWeek
          ? describe(activeWeek)
          : `${activeDays} active days · longest streak ${getLongestStreak(days)} days`}
      </p>
    </div>
  );
}
