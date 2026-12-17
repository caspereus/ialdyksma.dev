import { LANDMARKS, SPRITE_SIZE } from '@/components/home/landmarks';
import { SectionLabel } from '@/components/list';
import { PLACES } from '@/lib/places';
import { cn } from '@/lib/utils';

const visitedCount = PLACES.filter((place) => place.visited).length;

// Not visited yet: the same sprite as one flat silhouette
const STYLE = `.landmark.unvisited path { fill: #2e2e2e; }`;

function Progress({ value, total }: { value: number; total: number }) {
  return (
    <span className="flex items-center gap-2 tabular-nums">
      {value}/{total}
      <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 -rotate-90">
        <circle cx="10" cy="10" r="8" fill="none" strokeWidth="3" className="stroke-neutral-800" />
        <circle
          cx="10"
          cy="10"
          r="8"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          pathLength={total}
          strokeDasharray={`${value} ${total}`}
          className="stroke-blue-400"
        />
      </svg>
    </span>
  );
}

export function PlacesVisited({ className }: { className?: string }) {
  return (
    <section className={cn(className)}>
      <style>{STYLE}</style>
      <SectionLabel action={<Progress value={visitedCount} total={PLACES.length} />}>
        Places visited
      </SectionLabel>
      <ul className="grid grid-cols-[repeat(4,max-content)] justify-between gap-y-6 sm:grid-cols-[repeat(8,max-content)]">
        {PLACES.map((place) => (
          // Focusable so the name also shows on tap and from the keyboard
          <li
            key={place.id}
            tabIndex={0}
            className="group relative flex rounded-md max-sm:[&:nth-child(4n)>div]:right-0 max-sm:[&:nth-child(4n)>div]:left-auto max-sm:[&:nth-child(4n)>div]:translate-x-0 max-sm:[&:nth-child(4n+1)>div]:left-0 max-sm:[&:nth-child(4n+1)>div]:translate-x-0 outline-none focus-visible:ring-2 focus-visible:ring-neutral-600"
          >
            <svg
              role="img"
              aria-label={`${place.name}, ${place.visited ? 'visited' : 'not visited yet'}`}
              // One unit of margin all round for the outline
              viewBox={`-1 -1 ${SPRITE_SIZE + 2} ${SPRITE_SIZE + 2}`}
              shapeRendering="crispEdges"
              className={cn('landmark size-12', !place.visited && 'unvisited')}
            >
              {LANDMARKS[place.id].map((layer) => (
                <path key={layer.fill} fill={layer.fill} d={layer.d} />
              ))}
            </svg>
            {/* The drawing's own label already says the name to screen readers */}
            {/* A div, not a span: globals.css animates every span, which overrides opacity-0 */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-full left-1/2 mb-1 -translate-x-1/2 translate-y-1 rounded-md bg-neutral-800 px-2 py-1 text-xs whitespace-nowrap text-neutral-100 opacity-0 transition duration-200 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus:translate-y-0 group-focus:opacity-100 motion-reduce:transition-none"
            >
              {place.name}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
