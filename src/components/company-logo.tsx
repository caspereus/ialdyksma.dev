import { type ReactNode } from 'react';

import { createIso, fit } from '@/lib/isometric';
import { cn } from '@/lib/utils';

// The companies' logos as isometric solids. Each stands upright and faces the lower left, showing
// its front, its top and its right side, in the blue that the illustrations give the part a story
// is about.

const STYLE = `
  .logo-iso {
    --surface: hsl(var(--background));
    --accent: hsl(var(--primary));
    --front: color-mix(in oklab, var(--surface), var(--accent) 20%);
    --lid: color-mix(in oklab, var(--surface), var(--accent) 12%);
    --side: color-mix(in oklab, var(--surface), var(--accent) 32%);
  }
  .logo-iso .soft {
    --front: color-mix(in oklab, var(--surface), var(--accent) 8%);
    --lid: color-mix(in oklab, var(--surface), var(--accent) 4%);
    --side: color-mix(in oklab, var(--surface), var(--accent) 16%);
  }
  @media (prefers-color-scheme: dark) {
    .logo-iso {
      --front: color-mix(in oklab, var(--surface), var(--accent) 36%);
      --lid: color-mix(in oklab, var(--surface), var(--accent) 46%);
      --side: color-mix(in oklab, var(--surface), var(--accent) 26%);
    }
    .logo-iso .soft {
      --front: color-mix(in oklab, var(--surface), var(--accent) 16%);
      --lid: color-mix(in oklab, var(--surface), var(--accent) 24%);
      --side: color-mix(in oklab, var(--surface), var(--accent) 10%);
    }
  }
  .logo-iso .face { fill: var(--front); stroke: var(--accent); }
  .logo-iso .edge { fill: none; stroke: var(--accent); }
  .logo-iso :is(.face, .edge) { stroke-width: 1; vector-effect: non-scaling-stroke; }
`;

type Projection = ReturnType<typeof createIso>;
type Point = readonly [x: number, y: number]; // On the front of a logo, y running down
type Size = { width: number; height: number; depth: number };

type SolidProps = {
  k: Projection;
  size: Size;
  outline: Point[]; // Clockwise on screen
  from?: number; // Where along the depth it starts and ends, the back being 0
  to?: number;
};

/** Points along an arc. Angles are in degrees, clockwise from the right. */
const arc = (cx: number, cy: number, radius: number, start: number, end: number): Point[] => {
  const steps = Math.max(2, Math.ceil(Math.abs(end - start) / 8));
  return Array.from({ length: steps + 1 }, (_, i) => {
    const angle = ((start + ((end - start) * i) / steps) * Math.PI) / 180;
    return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)];
  });
};

const centreOf = (points: Point[]): Point => [
  points.reduce((sum, [x]) => sum + x, 0) / points.length,
  points.reduce((sum, [, y]) => sum + y, 0) / points.length,
];

/** An outline given a thickness. Its sides get their tone from the way they face. */
function Extrusion({ k, size, outline, from = 0, to = size.depth }: SolidProps) {
  const at = ([x, y]: Point, depth: number) => k.iso(x, depth, size.height - y);
  const walls = outline
    .map((a, i) => {
      const b = outline[(i + 1) % outline.length];
      const length = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      const middle = centreOf([a, b]);
      return {
        a,
        b,
        middle,
        // The direction the wall faces: to the right, and up
        right: (b[1] - a[1]) / length,
        up: (b[0] - a[0]) / length,
      };
    })
    .map((wall) => ({ ...wall, seen: wall.right + wall.up > 1e-6 }));
  // An upright stands where a wall comes into view or leaves it, and at a sharp corner in view
  const isCorner = (i: number) => {
    const [wall, before] = [walls[i], walls[(i - 1 + walls.length) % walls.length]];
    const turn = before.right * wall.right + before.up * wall.up; // The cosine of the angle
    return wall.seen !== before.seen || (wall.seen && turn < 0.85);
  };
  const inView = walls
    .map((wall, i) => ({ ...wall, start: isCorner(i), end: isCorner((i + 1) % walls.length) }))
    .filter(({ seen }) => seen)
    // Further away first: the viewer is to the right and above
    .toSorted((one, other) => one.middle[0] - one.middle[1] - (other.middle[0] - other.middle[1]));

  return (
    <>
      {inView.map(({ a, b, right, up, start, end }) => {
        const lightness = up / (Math.abs(up) + Math.abs(right)); // 1 on a top, 0 on a side
        const color = `color-mix(in oklab, var(--side), var(--lid) ${Math.round(Math.max(lightness, 0) * 100)}%)`;
        return (
          <g key={`${a}-${b}`}>
            <path
              d={k.pathOf([at(a, from), at(b, from), at(b, to), at(a, to)])}
              fill={color}
              stroke={color} // Closes the seams along a curve
            />
            <path
              className="edge"
              d={
                k.seg(at(a, from), at(b, from)) +
                (start ? k.seg(at(a, from), at(a, to)) : '') +
                (end ? k.seg(at(b, from), at(b, to)) : '')
              }
            />
          </g>
        );
      })}
    </>
  );
}

/** The front of an extrusion. */
const Front = ({ k, size, outline, at = size.depth }: FrontProps) => (
  <path className="face" d={k.pathOf(outline.map(([x, y]) => k.iso(x, at, size.height - y)))} />
);

type FrontProps = Omit<SolidProps, 'from' | 'to'> & { at?: number };

type Logo = { size: Size; draw: (k: Projection, size: Size) => ReactNode };

// An open doorway
const pintu: Logo = {
  size: { width: 14, height: 17, depth: 4 },
  draw: (k, size) => {
    const outline: Point[] = [
      [0, 17],
      ...arc(4.5, 4.5, 4.5, 180, 270),
      ...arc(9.5, 4.5, 4.5, 270, 360),
      [14, 17],
      [10.6, 17],
      ...arc(8.6, 5.4, 2, 0, -90),
      ...arc(5.4, 5.4, 2, 270, 180),
      [3.4, 17],
    ];
    return (
      <>
        <Extrusion k={k} size={size} outline={outline} />
        <Front k={k} size={size} outline={outline} />
      </>
    );
  },
};

// The name on two lines, on a plate
const RUANGGURU = [
  '###.#.#.###.###.###',
  '#...#.#...#.#.#.#.#',
  '#...#.#.###.#.#.#.#',
  '#...#.#.#.#.#.#.#.#',
  '#...###.###.#.#.###',
  '..................#',
  '###.#.#.###.#.#.###',
  '#.#.#.#.#...#.#....',
  '#.#.#.#.#...#.#....',
  '#.#.#.#.#...#.#....',
  '###.###.#...###.###',
  '..#................',
  '###................',
];
const ruangguru: Logo = {
  size: { width: 23, height: 17, depth: 4 },
  draw: (k, size) => {
    const outline = [
      ...arc(2.5, 2.5, 2.5, 180, 270),
      ...arc(20.5, 2.5, 2.5, 270, 360),
      ...arc(20.5, 14.5, 2.5, 0, 90),
      ...arc(2.5, 14.5, 2.5, 90, 180),
    ];
    const letters = RUANGGURU.flatMap((line, row) =>
      [...line.matchAll(/#+/g)].map(({ index, 0: run }) => {
        const [x, y] = [index + 2, row + 2];
        const corners: Point[] = [
          [x, y],
          [x + run.length, y],
          [x + run.length, y + 1],
          [x, y + 1],
        ];
        return k.pathOf(corners.map(([px, py]) => k.iso(px, size.depth, size.height - py)));
      }),
    );
    return (
      <>
        <Extrusion k={k} size={size} outline={outline} />
        <Front k={k} size={size} outline={outline} />
        <path d={letters.join('')} fill="var(--accent)" stroke="var(--accent)" strokeWidth={0.25} />
      </>
    );
  },
};

// A bolt of two triangles, with signal waves beside it
const recharge: Logo = {
  size: { width: 14, height: 18, depth: 3 },
  draw: (k, size) => {
    const wave = (radius: number) => [
      ...arc(4.6, 4.6, radius, 180, 270),
      ...arc(4.6, 4.6, radius - 1.2, 270, 180),
    ];
    const bolt: Point[] = [
      [10, 0],
      [10, 8.5],
      [14, 8.5],
      [6.5, 18],
      [6.5, 9.5],
      [1.5, 9.5],
    ];
    return (
      <>
        {[wave(4.6), wave(2.2), bolt].map((outline, i) => (
          <g key={i}>
            <Extrusion k={k} size={size} outline={outline} />
            <Front k={k} size={size} outline={outline} />
          </g>
        ))}
      </>
    );
  },
};

// A "b" of two circles, the lighter one in front
const bahaso: Logo = {
  size: { width: 10, height: 18, depth: 4 },
  draw: (k, size) => {
    const middle = 2.8; // The depth at which the stem ends and the lighter circle goes on
    const stem: Point[] = [...arc(5, 5, 5, 180, 450), [5, 13], [0, 13]];
    const circle = arc(5, 13, 5, 0, 352);
    const shared = { k, size };
    return (
      <>
        <g className="soft">
          <Extrusion {...shared} outline={circle} to={middle} />
        </g>
        <Extrusion {...shared} outline={stem} to={middle} />
        <Front {...shared} outline={stem} at={middle} />
        <g className="soft">
          <Extrusion {...shared} outline={circle} from={middle} />
          <Front {...shared} outline={circle} />
        </g>
      </>
    );
  },
};

// A heart, for what I build on my own
const personal: Logo = {
  size: { width: 14, height: 12.5, depth: 4 },
  draw: (k, size) => {
    const outline = Array.from({ length: 64 }, (_, i): Point => {
      const t = (i / 64) * 2 * Math.PI;
      const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
      return [7 + 7 * Math.sin(t) ** 3, ((12 - y) / 29) * 12.5];
    });
    return (
      <>
        <Extrusion k={k} size={size} outline={outline} />
        <Front k={k} size={size} outline={outline} />
      </>
    );
  },
};

const LOGOS: Partial<Record<string, Logo>> = {
  Pintu: pintu,
  Ruangguru: ruangguru,
  ReCharge: recharge,
  Bahaso: bahaso,
  'Personal projects': personal,
};

/** The isometric logo of a company, or nothing if it has none. Size it with a class. */
export function CompanyLogo({ name, className }: { name: string; className?: string }) {
  const logo = LOGOS[name];
  if (!logo) return null;

  const { width: w, height: h, depth: d } = logo.size;
  const frame = fit([{ x: 0, y: 0, z: 0, w, d, h }], { width: 100, pad: 1 });
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      strokeWidth={0.5}
      strokeLinejoin="round"
      className={cn('logo-iso', className)}
    >
      <style>{STYLE}</style>
      {logo.draw(createIso(frame), logo.size)}
    </svg>
  );
}
