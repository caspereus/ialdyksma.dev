import {
  type Box,
  line,
  type Projection,
  Solid,
  STYLE as BASE_STYLE,
} from '@/components/blog/post-illustration';
import { createIso, fit } from '@/lib/isometric';

// Figures for the universal frontend case study. One rule holds across all of them: the dark
// part is the one the story is about, and everything else is light.

const STYLE = `${BASE_STYLE}
  .universal-iso { stroke-width: 1; }
  .universal-iso .top { fill: var(--surface); }
  .universal-iso .left { fill: color-mix(in srgb, var(--surface), var(--ink) 5%); }
  .universal-iso .right { fill: color-mix(in srgb, var(--surface), var(--ink) 11%); }
  .universal-iso .well { fill: color-mix(in srgb, var(--surface), var(--ink) 5%); stroke: var(--etch); }
  .universal-iso .ui { fill: color-mix(in srgb, var(--surface), var(--ink) 7%); stroke: none; }
  .universal-iso .guide { fill: none; stroke: var(--edge); stroke-dasharray: 2 3; }
  .universal-iso .shared .top { fill: color-mix(in srgb, var(--surface), var(--ink) 84%); stroke: var(--ink); }
  .universal-iso .shared .left { fill: color-mix(in srgb, var(--surface), var(--ink) 92%); }
  .universal-iso .shared .right { fill: var(--ink); }
  .universal-iso .shared .edges { stroke: var(--ink); }
  .universal-iso .shared .mark { fill: var(--surface); stroke: none; }
  .universal-iso text { font-size: 15px; fill: var(--ink); }
  .universal-iso .note { fill: color-mix(in srgb, var(--surface), var(--ink) 68%); }
`;

export type Part = { k: Projection; x: number; y: number; z: number };
export type Size = { w: number; d: number };

/** A thin rounded plate. */
export const Plate = ({
  k,
  x,
  y,
  z,
  w,
  d,
  h = 4,
  r = 6,
}: Part & Size & { h?: number; r?: number }) => (
  <Solid faces={k.slab({ x, y, z, w, d, h, r }, { frontEdge: false })} />
);

/** The shared component: a dark card with an avatar and two lines of text. */
function Card({ k, x, y, z, w, d }: Part & Size) {
  const top = z + 3;
  const stroke = d * 0.14;
  return (
    <g className="shared">
      <Plate k={k} x={x} y={y} z={z} w={w} d={d} h={3} r={3} />
      <path className="mark" d={k.ring('z', [x + d / 2, y + d / 2, top], d * 0.27)} />
      <path
        className="mark"
        d={k.outline(x + d, y + d * 0.27, w - d * 1.4, stroke, stroke / 2, top)}
      />
      <path
        className="mark"
        d={k.outline(x + d, y + d * 0.59, (w - d) * 0.45, stroke, stroke / 2, top)}
      />
    </g>
  );
}

/** Dashed drop lines from the three corners in view of a lifted part to the place it belongs. */
export const Guides = ({
  k,
  x,
  y,
  w,
  d,
  from,
  to,
}: Omit<Part, 'z'> & Size & { from: number; to: number }) => (
  <path
    className="guide"
    d={
      line(k, [x + 1, y + d - 1, from], [x + 1, y + d - 1, to]) +
      line(k, [x + w - 1, y + d - 1, from], [x + w - 1, y + d - 1, to]) +
      line(k, [x + w - 1, y + 1, from], [x + w - 1, y + 1, to])
    }
  />
);

const BROWSER = { w: 88, d: 66 };
const PHONE = { w: 34, d: 66 };

/** A browser window lying flat, with the shared card in its page. */
function Browser({ k, x, y, z }: Part) {
  const top = z + 4;
  return (
    <>
      <Plate k={k} x={x} y={y} z={z} {...BROWSER} r={4} />
      {[6, 11, 16].map((dx) => (
        <path key={dx} className="etch" d={k.ring('z', [x + dx, y + 5.5, top], 1.5)} />
      ))}
      <path className="ui" d={k.outline(x + 24, y + 3, 44, 5, 2.5, top)} />
      <path className="etch" d={line(k, [x, y + 11, top], [x + BROWSER.w, y + 11, top])} />
      {[17, 24, 31, 38].map((dy) => (
        <path key={dy} className="ui" d={k.outline(x + 6, y + dy, 16, 3, 1.5, top)} />
      ))}
      <Card k={k} x={x + 29} y={y + 16} z={top} w={53} d={17} />
      {[29, 57].map((dx) => (
        <path key={dx} className="ui" d={k.outline(x + dx, y + 39, 25, 21, 2, top)} />
      ))}
    </>
  );
}

/** A phone lying flat. Its screen is left empty for the caller to fill. */
export function Phone({ k, x, y, z, w = PHONE.w, d = PHONE.d }: Part & Partial<Size>) {
  return (
    <>
      <Plate k={k} x={x} y={y} z={z} w={w} d={d} r={6} />
      <path className="etch" d={k.outline(x + 2, y + 2, w - 4, d - 4, 4.5, z + 4)} />
      <path className="lit" d={k.outline(x + w / 2 - 4, y + 4, 8, 2, 1, z + 4)} />
    </>
  );
}

/** The same card on the phone, over a list. */
function MobileApp({ k, x, y, z }: Part) {
  const top = z + 4;
  return (
    <>
      <Phone k={k} x={x} y={y} z={z} />
      <Card k={k} x={x + 4.5} y={y + 11} z={top} w={25} d={13} />
      {[29, 38, 47].map((dy) => (
        <path key={dy} className="ui" d={k.outline(x + 5, y + dy, 24, 6, 2, top)} />
      ))}
      <path className="etch" d={line(k, [x + 12, y + 60, top], [x + 22, y + 60, top])} />
    </>
  );
}

/** The navigation layer: screens joined by routes, along the two edges left in view. */
function Routes({ k, x, y, z, w, d }: Part & Size) {
  const top = z + 4;
  const [far, near] = [x + w - 12, y + d - 12];
  const stops: [number, number][] = [
    [far, y + 12],
    [x + 12, near],
    [x + 12 + (far - x - 12) / 2, near],
    [far, near],
  ];
  return (
    <>
      <Plate k={k} x={x} y={y} z={z} w={w} d={d} />
      <path
        className="edges"
        d={
          line(k, [x + 12, near, top], [far, near, top]) +
          line(k, [far, y + 12, top], [far, near, top])
        }
      />
      {stops.map(([sx, sy]) => (
        <Plate key={`${sx}-${sy}`} k={k} x={sx - 5} y={sy - 5} z={top} w={10} d={10} h={2} r={2} />
      ))}
    </>
  );
}

/** The component layer: a set of dark parts, along the two edges left in view. */
function Components({ k, x, y, z, w, d }: Part & Size) {
  const top = z + 4;
  const near = y + d - 18;
  const far = x + w - 18;
  return (
    <>
      <Plate k={k} x={x} y={y} z={z} w={w} d={d} />
      <g className="shared">
        {/* A checkbox, then an icon button */}
        <Plate k={k} x={far} y={y + 6} z={top} w={12} d={12} h={3} r={2} />
        <path className="mark" d={k.outline(far + 3.5, y + 9.5, 5, 5, 1, top + 3)} />
        <Plate k={k} x={far} y={y + 24} z={top} w={12} d={12} h={3} r={6} />
        <path className="mark" d={k.ring('z', [far + 6, y + 30, top + 3], 2)} />
      </g>
      <Card k={k} x={x + 6} y={near} z={top} w={w * 0.4} d={12} />
      <g className="shared">
        {/* A switch */}
        <Plate k={k} x={far - 14} y={near} z={top} w={26} d={12} h={3} r={6} />
        <path className="mark" d={k.ring('z', [far + 6, near + 6, top + 3], 3.5)} />
      </g>
    </>
  );
}

type FigureProps = {
  label: string;
  caption: string;
  bounds: Box[];
  width?: number; // Of the drawing. The rest of the frame is room for labels
  children: (k: Projection) => React.ReactNode;
};

const FRAME = 480;

export function Figure({ label, caption, bounds, width = FRAME, children }: FigureProps) {
  const frame = fit(bounds, { width, pad: 2 });
  const k = createIso({ scale: frame.scale, origin: frame.origin });

  return (
    <figure className="my-10">
      <svg
        className="post-iso universal-iso mx-auto h-auto w-full max-w-[30rem]"
        role="img"
        aria-label={label}
        viewBox={`0 0 ${FRAME} ${frame.height}`}
      >
        <style>{STYLE}</style>
        {children(k)}
      </svg>
      <figcaption className="mt-5 text-center text-sm text-neutral-600 dark:text-neutral-400">
        {caption}
      </figcaption>
    </figure>
  );
}

/** A name and a note beside a part, joined to it by a level leader. */
export function Label({
  at,
  to,
  name,
  note,
}: {
  at: readonly number[];
  to?: number; // Where the column of labels starts, when the part ends before it
  name: string;
  note: string;
}) {
  const [from, y] = at;
  const x = to ?? from;
  return (
    <>
      <path className="etch" d={`M${from + 5} ${y}H${x + 22}`} />
      <text x={x + 29} y={y - 2}>
        {name}
      </text>
      <text className="note" x={x + 29} y={y + 16}>
        {note}
      </text>
    </>
  );
}

/** A name centred under the front corner of a sheet. */
export function Name({ k, x, y, children }: Omit<Part, 'z'> & { children: string }) {
  const [px, py] = k.iso(x, y, 0);
  return (
    <text x={px} y={py + 20} textAnchor="middle">
      {children}
    </text>
  );
}

/** Text lying flat on a part, reading along +x. Its size is in world units. */
export function FlatText({
  k,
  x,
  y,
  z,
  light,
  children,
}: Part & { light?: boolean; children: string }) {
  return (
    <text
      style={{ fontSize: 9, fill: light ? 'var(--surface)' : undefined }}
      transform={k.onPlane('top', [x, y, z])}
    >
      {children}
    </text>
  );
}

// ---- Two towers: every layer built once per platform ----
function DuplicatedWorkFigure() {
  const size = { w: 88, d: 66 };
  const apart = 84;
  const gap = 32;

  return (
    <Figure
      label="Two separate towers, one ending in a browser and one in a phone, each with its own navigation and component layers"
      caption="Before: each platform carries its own copy of every layer"
      bounds={[
        { x: 0, y: apart, z: 0, ...size, h: 2 * gap + 7 },
        { x: apart, y: 0, z: 0, ...size, h: 2 * gap + 7 },
      ]}
    >
      {(k) => (
        <>
          <Components k={k} x={0} y={apart} z={0} {...size} />
          <Routes k={k} x={0} y={apart} z={gap} {...size} />
          <Browser k={k} x={0} y={apart} z={2 * gap} />
          <Components k={k} x={apart} y={0} z={0} {...size} />
          <Routes k={k} x={apart} y={0} z={gap} {...size} />
          <MobileApp k={k} x={apart + 27} y={0} z={2 * gap} />
        </>
      )}
    </Figure>
  );
}

// ---- One tower: both platforms stand on the same layers ----
function UniversalFrontendFigure() {
  const size = { w: 130, d: 66 };
  const gap = 34;
  const corner = (k: Projection, level: number) => k.iso(size.w, 0, level * gap + 2);

  return (
    <Figure
      label="A browser and a phone on top of one shared tower: Solito for navigation, Tamagui for components, and React Native Web at the base"
      caption="After: both platforms stand on the same layers"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 3 * gap + 7 }]}
      width={318}
    >
      {(k) => (
        <>
          <Plate k={k} x={0} y={0} z={0} {...size} />
          {Array.from({ length: 9 }, (_, i) => (
            <path key={i} className="well" d={k.outline(6 + i * 13.5, 50, 10, 10, 2, 4)} />
          ))}
          {[8, 22, 36].map((y) => (
            <path key={y} className="well" d={k.outline(114, y, 10, 10, 2, 4)} />
          ))}
          <Components k={k} x={0} y={0} z={gap} {...size} />
          <Routes k={k} x={0} y={0} z={2 * gap} {...size} />
          <Browser k={k} x={0} y={0} z={3 * gap} />
          <MobileApp k={k} x={96} y={0} z={3 * gap} />
          <Label at={corner(k, 3)} name="Web and mobile" note="Next.js, native" />
          <Label at={corner(k, 2)} name="Solito" note="Navigation" />
          <Label at={corner(k, 1)} name="Tamagui" note="Components" />
          <Label at={corner(k, 0)} name="React Native" note="and RN Web" />
        </>
      )}
    </Figure>
  );
}

// ---- A platform with one piece missing, and the part that fills it ----
function PolyfillFigure() {
  const cell = 26;
  const [columns, rows] = [5, 3];
  const size = { w: columns * cell + 6, d: rows * cell + 6 };
  const hole = { column: 3, row: 1 };
  const lift = 42;
  const at = (column: number, row: number) => ({ x: 5 + column * cell, y: 5 + row * cell });
  const tile = { w: cell - 4, d: cell - 4 };
  const gap = at(hole.column, hole.row);

  return (
    <Figure
      label="A tray of tiles with one missing, and a dark tile above it, about to fill the gap"
      caption="A polyfill supplies the one piece a platform does not have"
      bounds={[
        { x: 0, y: 0, z: 0, ...size, h: 14 },
        { ...gap, z: lift, ...tile, h: 6 },
      ]}
      width={400}
    >
      {(k) => {
        const tiles = Array.from({ length: columns * rows }, (_, i) => ({
          column: i % columns,
          row: Math.floor(i / columns),
        }));
        return (
          <g transform="translate(40 0)">
            <Plate k={k} x={0} y={0} z={0} {...size} h={8} />
            {tiles.map(({ column, row }) => {
              const spot = at(column, row);
              return column === hole.column && row === hole.row ? (
                <path
                  key="hole"
                  className="well"
                  d={k.outline(spot.x, spot.y, tile.w, tile.d, 3, 8)}
                />
              ) : (
                <g key={`${column}-${row}`}>
                  <Plate k={k} {...spot} z={8} {...tile} h={6} r={3} />
                  <path className="etch" d={k.ring('z', [spot.x + 11, spot.y + 11, 14], 4)} />
                </g>
              );
            })}
            <Guides k={k} {...gap} {...tile} from={lift} to={14} />
            <g className="shared">
              <Plate k={k} {...gap} z={lift} {...tile} h={6} r={3} />
              <path className="mark" d={k.ring('z', [gap.x + 11, gap.y + 11, lift + 6], 4)} />
            </g>
          </g>
        );
      }}
    </Figure>
  );
}

// ---- Three products with their own layouts and one card in common ----
function ReuseFigure() {
  const size = { w: 46, d: 88 };
  const card = { w: 36, d: 17 };
  const apart = 66;
  const lift = 26;
  const products = [
    {
      slot: 12,
      blocks: [
        [34, 36, 22],
        [60, 17, 18],
        [60, 17, 18, 19],
      ],
    },
    {
      slot: 36,
      blocks: [
        [12, 36, 20],
        [58, 36, 5],
        [66, 36, 5],
        [74, 24, 5],
      ],
    },
    {
      slot: 60,
      blocks: [
        [12, 17, 20],
        [12, 17, 20, 19],
        [37, 36, 5],
        [45, 36, 5],
        [53, 22, 4],
      ],
    },
  ];

  return (
    <Figure
      label="Three phones with different layouts, each receiving the same dark card"
      caption="Each product has its own screens. The shared feature is built once."
      bounds={products.flatMap(({ slot }, i) => {
        const [x, y] = [i * apart, (2 - i) * apart];
        return [
          { x, y, z: 0, ...size, h: 4 },
          { x: x + 5, y: y + slot, z: lift, ...card, h: 3 },
        ];
      })}
    >
      {(k) =>
        products.map(({ slot, blocks }, i) => {
          const [x, y] = [i * apart, (2 - i) * apart];
          const place = { x: x + 5, y: y + slot };
          return (
            <g key={slot}>
              <Phone k={k} x={x} y={y} z={0} {...size} />
              {blocks.map(([dy, w, d, dx = 0]) => (
                <path
                  key={`${dy}-${dx}`}
                  className="ui"
                  d={k.outline(x + 5 + dx, y + dy, w, d, 2, 4)}
                />
              ))}
              <path className="well" d={k.outline(place.x, place.y, card.w, card.d, 3, 4)} />
              <Guides k={k} {...place} {...card} from={lift} to={4} />
              <Card k={k} {...place} z={lift} {...card} />
            </g>
          );
        })
      }
    </Figure>
  );
}

// Used by name in the .mdx files
export const UNIVERSAL_FIGURES = {
  DuplicatedWorkFigure,
  UniversalFrontendFigure,
  PolyfillFigure,
  ReuseFigure,
};
