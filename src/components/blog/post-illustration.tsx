import { type createIso } from '@/lib/isometric';

// The base every isometric drawing builds on. Parts are listed back to front.

export type Box = { x: number; y: number; z: number; w: number; d: number; h: number };
export type Projection = ReturnType<typeof createIso>;
type World = [number, number, number];

/**
 * The style of every isometric drawing, on the home page and in the articles: greys, with blue for
 * the part the story is about. `root` and `accent` are class names, for the drawing and that part.
 */
export const isoStyle = (root: string, accent: string) => `
  .${root} {
    --surface: hsl(var(--background));
    --ink: hsl(var(--foreground));
    --accent: hsl(var(--primary));
    --top: var(--surface);
    --left: color-mix(in oklab, var(--surface), var(--ink) 3%);
    --right: color-mix(in oklab, var(--surface), var(--ink) 7%);
    --edge: color-mix(in oklab, var(--surface), var(--ink) 36%);
    --etch: color-mix(in oklab, var(--surface), var(--ink) 18%);
    --fill: color-mix(in oklab, var(--surface), var(--ink) 9%);
    stroke-width: 1;
    stroke-linecap: round;
    stroke-linejoin: round;
  }
  .${root} .${accent} {
    --top: color-mix(in oklab, var(--surface), var(--accent) 12%);
    --left: color-mix(in oklab, var(--surface), var(--accent) 20%);
    --right: color-mix(in oklab, var(--surface), var(--accent) 32%);
    --edge: var(--accent);
    --etch: var(--accent);
  }
  /* Tops stay the lightest on a blue surface */
  @media (prefers-color-scheme: dark) {
    .${root} {
      --top: color-mix(in oklab, var(--surface), var(--ink) 16%);
      --left: color-mix(in oklab, var(--surface), var(--ink) 10%);
      --right: color-mix(in oklab, var(--surface), var(--ink) 5%);
      --edge: color-mix(in oklab, var(--surface), var(--ink) 48%);
      --etch: color-mix(in oklab, var(--surface), var(--ink) 32%);
      --fill: color-mix(in oklab, var(--surface), var(--ink) 28%);
    }
    .${root} .${accent} {
      --top: color-mix(in oklab, var(--surface), var(--accent) 46%);
      --left: color-mix(in oklab, var(--surface), var(--accent) 36%);
      --right: color-mix(in oklab, var(--surface), var(--accent) 26%);
    }
  }
  .${root} :is(path, ellipse, circle) { vector-effect: non-scaling-stroke; }
  .${root} .top { fill: var(--top); stroke: var(--edge); }
  .${root} .left { fill: var(--left); }
  .${root} .right { fill: var(--right); }
  .${root} .edges { fill: none; stroke: var(--edge); }
  .${root} .etch { fill: none; stroke: var(--etch); }
  .${root} .guide { fill: none; stroke: var(--edge); stroke-dasharray: 2.5 2.5; }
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
    { name: 'ESLint', time: '31.0 s', seconds: 31.025, bar: 'bg-neutral-300 dark:bg-neutral-700' },
    { name: 'Oxlint', time: '0.50 s', seconds: 0.4996, bar: 'bg-primary' },
  ];

  return (
    <figure className="my-8 text-sm">
      {runs.map((run) => (
        <div key={run.name} className="mb-4">
          <div className="mb-1.5 flex justify-between text-neutral-700 dark:text-neutral-300">
            <div>{run.name}</div>
            <div className="tabular-nums">{run.time}</div>
          </div>
          <div
            aria-hidden="true"
            className={`rounded-sm ${run.bar}`}
            style={{
              height: 12,
              width: `${(run.seconds / runs[0].seconds) * 100}%`,
            }}
          />
        </div>
      ))}
      <figcaption className="text-neutral-600 dark:text-neutral-400">
        Linting VS Code on an M2 Max, bars to scale
      </figcaption>
    </figure>
  );
}

// Used by name in the .mdx files
export const POST_FIGURES = {
  LintSpeedFigure,
};
