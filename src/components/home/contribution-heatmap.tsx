import { type Contributions } from '@/lib/contributions';

const levelClassNames = [
  'bg-neutral-800',
  'bg-emerald-950',
  'bg-emerald-800',
  'bg-emerald-600',
  'bg-emerald-400',
];

export function ContributionHeatmap({ total, days }: Contributions) {
  // Rows are weekdays starting on Sunday, so offset the first day into place
  const firstRow = new Date(`${days[0].date}T00:00:00Z`).getUTCDay() + 1;
  const weeks = Math.ceil((firstRow - 1 + days.length) / 7);

  return (
    // Reversed row so narrow screens start scrolled to the most recent weeks
    <div className="flex flex-row-reverse overflow-x-auto">
      <div
        role="img"
        aria-label={`${total} GitHub contributions in the last year`}
        className="grid w-full min-w-[46rem] shrink-0 grid-flow-col grid-rows-7 gap-[3px]"
        style={{ gridTemplateColumns: `repeat(${weeks}, minmax(0, 1fr))` }}
      >
        {days.map((day, index) => (
          <span
            key={day.date}
            title={`${day.count} on ${day.date}`}
            className={`aspect-square rounded-[2px] ${levelClassNames[day.level]}`}
            style={index === 0 ? { gridRowStart: firstRow } : undefined}
          />
        ))}
      </div>
    </div>
  );
}
