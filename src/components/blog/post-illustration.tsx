import { type createIso } from '@/lib/isometric';

// The base every isometric figure in a post builds on. Parts are listed back to front.

export type Box = { x: number; y: number; z: number; w: number; d: number; h: number };
export type Projection = ReturnType<typeof createIso>;
type World = [number, number, number];

export const STYLE = `
  .post-iso {
    --surface: hsl(var(--background));
    --ink: hsl(var(--foreground));
    --top: color-mix(in srgb, var(--surface), var(--ink) 3%);
    --left: color-mix(in srgb, var(--surface), var(--ink) 9%);
    --right: color-mix(in srgb, var(--surface), var(--ink) 15%);
    --edge: color-mix(in srgb, var(--surface), var(--ink) 60%);
    --etch: color-mix(in srgb, var(--surface), var(--ink) 34%);
    stroke-width: 1.25;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .post-iso path { vector-effect: non-scaling-stroke; }
  .post-iso .top { fill: var(--top); stroke: var(--edge); }
  .post-iso .left { fill: var(--left); }
  .post-iso .right { fill: var(--right); }
  .post-iso .flat { fill: var(--left); stroke: var(--edge); }
  .post-iso .edges { fill: none; stroke: var(--edge); }
  .post-iso .etch { fill: none; stroke: var(--etch); }
  .post-iso .bright { fill: none; stroke: var(--ink); stroke-width: 2; }
  .post-iso .lit { fill: var(--ink); stroke: var(--ink); }
`;

export function Solid({ faces }: { faces: ReturnType<Projection['slab']> }) {
  return (
    <>
      <path className="left" d={faces.left} />
      <path className="right" d={faces.right} />
      <path className="edges" d={faces.edges} />
      <path className="top" d={faces.top} />
    </>
  );
}

export const line = (k: Projection, from: World, to: World) => k.seg(k.iso(...from), k.iso(...to));

/** Bars drawn to scale: the time to lint VS Code on an M2 Max. */
function LintSpeedFigure() {
  const runs = [
    { name: 'ESLint', time: '31.0 s', seconds: 31.025, color: '#a3a3a3' },
    { name: 'Oxlint', time: '0.50 s', seconds: 0.4996, color: '#171717' },
  ];

  return (
    <figure className="my-8 text-sm">
      {runs.map((run) => (
        <div key={run.name} className="mb-4">
          <div className="mb-1.5 flex justify-between text-neutral-700">
            <div>{run.name}</div>
            <div className="tabular-nums">{run.time}</div>
          </div>
          <div
            aria-hidden="true"
            className="rounded-sm"
            style={{
              height: 12,
              width: `${(run.seconds / runs[0].seconds) * 100}%`,
              background: run.color,
            }}
          />
        </div>
      ))}
      <figcaption className="text-neutral-600">
        Linting VS Code on an M2 Max, bars to scale
      </figcaption>
    </figure>
  );
}

// Used by name in the .mdx files
export const POST_FIGURES = {
  LintSpeedFigure,
};
