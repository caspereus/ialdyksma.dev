'use client';

import { useState } from 'react';

import { formatDate } from '@/lib/blog';
import { type Contributions } from '@/lib/contributions';

type Day = Contributions['days'][number];

const levelClassNames = [
  'bg-neutral-100',
  'bg-emerald-200',
  'bg-emerald-400',
  'bg-emerald-600',
  'bg-emerald-800',
];

// A month label needs about this many columns before the next one can start
const MIN_LABEL_GAP = 3;

const monthName = (date: string) =>
  new Date(`${date}T00:00:00Z`).toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });

/** The column where each new month starts, skipping labels that would collide. */
function getMonthLabels(days: Day[], offset: number) {
  const labels: { column: number; month: string }[] = [];
  let previous = '';

  for (let index = 0; index < days.length; index++) {
    const month = monthName(days[index].date);
    if (month === previous) continue;
    previous = month;

    const column = Math.floor((index + offset) / 7) + 1;
    const last = labels.at(-1);
    // The first month is often only a few days long, so the next one replaces it
    if (last && column - last.column < MIN_LABEL_GAP) labels.pop();
    labels.push({ column, month });
  }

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

export function ContributionHeatmap({ total, days }: Contributions) {
  const [activeDay, setActiveDay] = useState<Day | null>(null);

  // Rows are weekdays starting on Sunday, so offset the first day into place
  const offset = new Date(`${days[0].date}T00:00:00Z`).getUTCDay();
  const weeks = Math.ceil((offset + days.length) / 7);
  const columns = { gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` };
  const activeDays = days.filter((day) => day.count > 0).length;

  return (
    <div>
      {/* Reversed row so narrow screens start scrolled to the most recent weeks */}
      <div className="flex flex-row-reverse overflow-x-auto">
        <div className="w-full min-w-[46rem] shrink-0 p-px">
          <div aria-hidden="true" className="mb-2 grid gap-[3px] text-xs" style={columns}>
            {getMonthLabels(days, offset).map(({ column, month }) => (
              <div
                key={column}
                className="row-start-1 whitespace-nowrap"
                style={{ gridColumnStart: column }}
              >
                {month}
              </div>
            ))}
          </div>
          <div
            role="img"
            aria-label={`${total} GitHub contributions in the last year`}
            className="grid grid-flow-col grid-rows-7 gap-[3px]"
            style={columns}
            onPointerLeave={() => setActiveDay(null)}
          >
            {days.map((day, index) => (
              <div
                key={day.date}
                onPointerEnter={() => setActiveDay(day)}
                className={`aspect-square rounded-[3px] ring-neutral-900/60 transition-shadow hover:ring-1 ${levelClassNames[day.level]}`}
                style={index === 0 ? { gridRowStart: offset + 1 } : undefined}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-xs">
        <p className="tabular-nums">
          {activeDay
            ? describe(activeDay)
            : `${activeDays} active days · longest streak ${getLongestStreak(days)} days`}
        </p>
        <div aria-hidden="true" className="flex items-center gap-[3px]">
          <div className="mr-1">Less</div>
          {levelClassNames.map((className) => (
            <div key={className} className={`size-2.5 rounded-[3px] ${className}`} />
          ))}
          <div className="ml-1">More</div>
        </div>
      </div>
    </div>
  );
}
