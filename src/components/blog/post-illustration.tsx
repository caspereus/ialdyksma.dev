import { createIso, fit } from '@/lib/isometric';

// Isometric drawings: the figures inside posts and the bucket list header. Parts are listed back to front.

type Box = { x: number; y: number; z: number; w: number; d: number; h: number };
type Projection = ReturnType<typeof createIso>;
type World = [number, number, number];

type Scene = {
  label: string;
  bounds: Box[]; // Everything the drawing reaches, used to frame it
  draw: (k: Projection) => React.ReactNode;
};

const STYLE = `
  .post-iso {
    --surface: hsl(var(--background));
    --ink: hsl(var(--foreground));
    --top: color-mix(in srgb, var(--surface), var(--ink) 24%);
    --left: color-mix(in srgb, var(--surface), var(--ink) 16%);
    --right: color-mix(in srgb, var(--surface), var(--ink) 10%);
    --edge: color-mix(in srgb, var(--surface), var(--ink) 72%);
    --etch: color-mix(in srgb, var(--surface), var(--ink) 46%);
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

function Solid({ faces }: { faces: ReturnType<Projection['slab']> }) {
  return (
    <>
      <path className="left" d={faces.left} />
      <path className="right" d={faces.right} />
      <path className="edges" d={faces.edges} />
      <path className="top" d={faces.top} />
    </>
  );
}

const line = (k: Projection, from: World, to: World) => k.seg(k.iso(...from), k.iso(...to));

/** A flat arrow on the ground, pointing along +x. */
const arrow = (k: Projection, from: number, to: number, y: number) => (
  <path
    className="bright"
    d={
      line(k, [from, y, 0], [to, y, 0]) +
      line(k, [to - 7, y - 6, 0], [to, y, 0]) +
      line(k, [to - 7, y + 6, 0], [to, y, 0])
    }
  />
);

// ---- Many ticks become one update ----
const batching: Scene = {
  label: 'Many small ticks collected into one larger update',
  bounds: [{ x: 0, y: 0, z: 0, w: 140, d: 46, h: 26 }],
  draw: (k) => (
    <>
      {[
        [0, 0, 4],
        [0, 18, 0],
        [0, 36, 7],
        [15, 8, 0],
        [15, 28, 3],
        [30, 0, 0],
        [30, 18, 9],
        [30, 36, 0],
      ].map(([x, y, z]) => (
        <Solid key={`${x}-${y}`} faces={k.slab({ x, y, z, w: 8, d: 8, h: 8 })} />
      ))}
      {arrow(k, 46, 72, 22)}
      <Solid faces={k.slab({ x: 106, y: 6, z: 0, w: 34, d: 34, h: 24 })} />
      <path className="lit" d={k.quad(118, 18, 10, 10, 24)} />
    </>
  ),
};

// ---- Only the fields people see get through ----
const filtering: Scene = {
  label: 'Six incoming fields, of which only three pass through to the store',
  bounds: [{ x: 0, y: 0, z: 0, w: 116, d: 82, h: 14 }],
  draw: (k) => {
    const fields = [0, 1, 2, 3, 4, 5];
    const matters = (i: number) => i % 2 === 0;
    return (
      <>
        {fields.map((i) => (
          <g key={i}>
            <Solid faces={k.slab({ x: 0, y: i * 14, z: 0, w: 22, d: 9, h: 5 })} />
            <path
              className={matters(i) ? 'bright' : 'etch'}
              d={line(k, [24, i * 14 + 4.5, 0], [52, i * 14 + 4.5, 0])}
            />
          </g>
        ))}
        <Solid faces={k.slab({ x: 52, y: -2, z: 0, w: 5, d: 86, h: 14 })} />
        {fields.filter(matters).map((i) => (
          <g key={i}>
            <path className="bright" d={line(k, [57, i * 14 + 4.5, 0], [92, i * 14 + 4.5, 0])} />
            <Solid faces={k.slab({ x: 94, y: i * 14, z: 0, w: 22, d: 9, h: 5 })} />
            <path className="lit" d={k.quad(100, i * 14 + 2.5, 10, 4, 5)} />
          </g>
        ))}
      </>
    );
  },
};

// ---- Uneven raw values become one tidy shape ----
const normalizing: Scene = {
  label: 'Uneven raw values turned into evenly shaped ones',
  bounds: [{ x: 0, y: 0, z: 0, w: 118, d: 70, h: 34 }],
  draw: (k) => (
    <>
      {[
        [2, 0, 13, 22],
        [10, 18, 22, 8],
        [0, 36, 10, 32],
        [8, 54, 18, 14],
      ].map(([x, y, w, h]) => (
        <Solid key={y} faces={k.slab({ x, y, z: 0, w, d: 12, h })} />
      ))}
      {arrow(k, 38, 70, 33)}
      {[0, 18, 36, 54].map((y) => (
        <g key={y}>
          <Solid faces={k.slab({ x: 84, y, z: 0, w: 34, d: 12, h: 12 })} />
          <path className="bright" d={line(k, [90, y + 6, 12], [112, y + 6, 12])} />
        </g>
      ))}
    </>
  ),
};

// ---- A bucket with its handle up ----
const bucket: Scene = {
  label: 'A bucket',
  bounds: [{ x: -36, y: -36, z: 0, w: 72, d: 72, h: 100 }],
  draw: (k) => {
    // The handle runs across the screen, from one side of the rim to the other
    const handle = Array.from({ length: 13 }, (_, i): World => {
      const angle = (i * Math.PI) / 12;
      const out = (Math.cos(angle) * 36) / Math.SQRT2;
      return [out, -out, 56 + Math.sin(angle) * 40];
    });
    return (
      <>
        <Solid faces={k.cylinder({ x: 0, y: 0, z: 0, radius: 36, h: 56 })} />
        <path className="edges" d={k.ring('z', [0, 0, 56], 31)} />
        <path className="etch" d={k.ring('z', [0, 0, 56], 24)} />
        <path
          className="bright"
          d={handle
            .slice(1)
            .map((p, i) => line(k, handle[i], p))
            .join('')}
        />
      </>
    );
  },
};

function Drawing({ scene, width, className }: { scene: Scene; width: number; className: string }) {
  const frame = fit(scene.bounds, { width, pad: 2 });
  const k = createIso({ scale: frame.scale, origin: frame.origin });

  return (
    <svg
      className={`post-iso ${className}`}
      role="img"
      aria-label={scene.label}
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      preserveAspectRatio="xMinYMid meet"
    >
      <style>{STYLE}</style>
      {scene.draw(k)}
    </svg>
  );
}

export function BucketDrawing() {
  return <Drawing scene={bucket} width={140} className="mb-8 h-auto w-32" />;
}

/** An illustration inside a post's text, labelled where it starts and where it ends. */
function Figure({ scene, from, to }: { scene: Scene; from: string; to: string }) {
  return (
    <figure className="my-8">
      <Drawing scene={scene} width={480} className="mx-auto h-auto w-full max-w-[30rem]" />
      <figcaption className="mt-4 flex items-center justify-between gap-3 text-sm text-neutral-300">
        <span>{from}</span>
        <span aria-hidden="true" className="h-px flex-1 bg-neutral-700" />
        <span className="sr-only">to</span>
        <span className="text-white">{to}</span>
      </figcaption>
    </figure>
  );
}

/** Bars drawn to scale: the time to lint VS Code on an M2 Max. */
function LintSpeedFigure() {
  const runs = [
    { name: 'ESLint', time: '31.0 s', seconds: 31.025, color: '#737373' },
    { name: 'Oxlint', time: '0.50 s', seconds: 0.4996, color: '#ffffff' },
  ];

  return (
    <figure className="my-8 text-sm">
      {runs.map((run) => (
        <div key={run.name} className="mb-4">
          <div className="mb-1.5 flex justify-between text-neutral-300">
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
      <figcaption className="text-neutral-400">
        Linting VS Code on an M2 Max, bars to scale
      </figcaption>
    </figure>
  );
}

// Used by name in the .mdx files
export const POST_FIGURES = {
  LintSpeedFigure,
  BatchingFigure: () => <Figure scene={batching} from="Many price ticks" to="One update" />,
  FilteringFigure: () => (
    <Figure scene={filtering} from="Six incoming fields" to="Three reach the store" />
  ),
  NormalizingFigure: () => (
    <Figure scene={normalizing} from="Raw, uneven data" to="Formatted before render" />
  ),
};
