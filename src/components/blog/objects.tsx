import { type ReactNode } from 'react';

import { type Projection } from '@/components/blog/post-illustration';
import { block, type Item, post, type Tint } from '@/components/blog/story-illustration';

// Things people know on sight, for figures that would otherwise be plain blocks.

type At = [x: number, y: number, z: number];

/**
 * Flat art on a face. On the `left` one, x runs along the face and y down it. On a `top`, x and y
 * run along the ground.
 */
export const On = ({
  k,
  at,
  plane = 'left',
  children,
}: {
  k: Projection;
  at: At;
  plane?: 'left' | 'top';
  children: ReactNode;
}) => <g transform={k.onPlane(plane, at)}>{children}</g>;

/** Words on a face, centred on (x, y) inside <On>. Their size is in world units. */
export const FaceText = ({
  x,
  y,
  size = 8,
  children,
}: {
  x: number;
  y: number;
  size?: number;
  children: ReactNode;
}) => (
  <text x={x} y={y + size * 0.35} textAnchor="middle" style={{ fontSize: size }}>
    {children}
  </text>
);

/** A bar that stands for a line of text or a button. */
export const Bar = ({
  x,
  y,
  w,
  h = 4,
  className = 'ui',
}: {
  x: number;
  y: number;
  w: number;
  h?: number;
  className?: string;
}) => (
  <path
    className={className}
    d={`M${x + h / 2} ${y}h${w - h}a${h / 2} ${h / 2} 0 0 1 0 ${h}h${h - w}a${h / 2} ${h / 2} 0 0 1 0 ${-h}z`}
  />
);

/** A tick, centred on (x, y). */
export const Tick = ({ x, y, size = 4 }: { x: number; y: number; size?: number }) => (
  <path
    className="bright"
    d={`M${x - size} ${y}l${size * 0.7} ${size * 0.7}l${size * 1.3} ${-size * 1.4}`}
  />
);

/** A beetle seen from above, about 30 long at scale 1, upright in the picture when it lies flat. */
export const Bug = ({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) => (
  <g className="shared" transform={`translate(${x} ${y}) rotate(-45) scale(${scale})`}>
    <path
      className="bright"
      d="M-7 -2l-8 -5M-8 4h-9M-7 9l-8 6M7 -2l8 -5M8 4h9M7 9l8 6M-3 -13l-4 -6M3 -13l4 -6"
    />
    <circle className="mark" cy="-9" r="5" />
    <ellipse className="lit" cy="4" rx="9" ry="12" />
    <path className="etch" d="M0 -8V16" />
    <path className="bright" d="M-4.5 0h.1M4.5 0h.1M-4 8h.1M4 8h.1" style={{ strokeWidth: 3.5 }} />
  </g>
);

/** A magnifying glass lying flat, with what it shows inside the lens. */
export const magnifier = (
  [x, y, z]: At,
  radius: number,
  inside: (k: Projection) => ReactNode,
): Item[] => [
  {
    ...post([x, y, z], radius, 3, 'accent'),
    detail: (k) => (
      <On k={k} plane="top" at={[x, y, z + 3]}>
        <circle className="top" r={radius * 0.8} />
        {inside(k)}
      </On>
    ),
  },
  block([x + radius - 0.5, y - 2.5, z], [radius * 1.1, 5, 3], 'accent'),
];

/** A window standing up, with its contents drawn from the corner below the title bar. */
export const standingWindow = (
  [x, y, z]: At,
  [w, h]: [number, number],
  contents: (k: Projection) => ReactNode,
  tint?: Tint,
): Item => ({
  ...block([x, y, z], [w, 4, h], tint),
  detail: (k) => (
    <>
      <On k={k} at={[x, y + 4, z + h]}>
        <path className="edges" d={`M0 8h${w}`} />
        {[5, 10, 15].map((cx) => (
          <circle key={cx} className="ui" cx={cx} cy="4" r="1.5" />
        ))}
      </On>
      <On k={k} at={[x, y + 4, z + h - 8]}>
        {contents(k)}
      </On>
    </>
  ),
});

/** A phone standing up, with its contents drawn from its top left corner. */
export const standingPhone = (
  [x, y, z]: At,
  [w, h]: [number, number],
  contents: (k: Projection) => ReactNode,
): Item => ({
  ...block([x, y, z], [w, 4, h]),
  detail: (k) => (
    <On k={k} at={[x, y + 4, z + h]}>
      <path className="top" d={`M2.5 3h${w - 5}v${h - 6}h${5 - w}z`} />
      <Bar x={w / 2 - 4} y={4.5} w={8} h={1.8} />
      {contents(k)}
    </On>
  ),
});

/** An open laptop, with code on its screen. */
export const laptop = ([x, y, z]: At): Item[] => [
  {
    ...block([x, y, z], [38, 26, 2]),
    detail: (k) => (
      <On k={k} plane="top" at={[x, y, z + 2]}>
        {[6, 10.5, 15].map((top) => (
          <Bar key={top} x={4} y={top} w={30} h={3} />
        ))}
      </On>
    ),
  },
  {
    ...block([x, y, z + 2], [38, 2, 25]),
    detail: (k) => (
      <On k={k} at={[x, y + 2, z + 27]}>
        <path className="top" d="M2 2h34v20h-34z" />
        <path className="edges" d="M13 7l-5 5l5 5M25 7l5 5l-5 5" />
        <path className="bright" d="M21 6l-4 12" />
      </On>
    ),
  },
];

/** A cone, its base at height z. */
const cone = ([x, y, z]: At, radius: number, h: number): Item => ({
  box: { x: x - radius, y: y - radius, z, w: 2 * radius, d: 2 * radius, h },
  draw: (k) => {
    // Round the front of the base, from the point furthest left to the one furthest right
    const rim = Array.from({ length: 13 }, (_, i) => {
      const angle = ((135 - i * 15) * Math.PI) / 180;
      return k.iso(x + radius * Math.cos(angle), y + radius * Math.sin(angle), z);
    });
    const tip = k.iso(x, y, z + h);
    return (
      <>
        <path className="left" d={k.pathOf([tip, ...rim.slice(0, 7)])} />
        <path className="right" d={k.pathOf([tip, ...rim.slice(6)])} />
        <path className="edges" d={k.pathOf([tip, ...rim])} />
      </>
    );
  },
});

/** A rocket on its fins, about 46 tall. */
export const rocket = ([x, y, z]: At): Item[] => [
  block([x - 13, y - 1.5, z], [26, 3, 11]),
  block([x - 1.5, y - 13, z], [3, 26, 11]),
  {
    ...post([x, y, z + 4], 8, 26),
    detail: (k) => {
      // The porthole faces the viewer, between the two visible sides
      const [cx, cy] = k.iso(x + 5.6, y + 5.6, z + 23);
      const [edge] = k.iso(x + 5.6 + 2, y + 5.6 - 2, z + 23);
      return <circle className="top" cx={cx} cy={cy} r={edge - cx} />;
    },
  },
  cone([x, y, z + 30], 8, 18),
];

/** A building with a door and rows of windows. */
export const house = ([x, y, z]: At, [w, d, h]: [number, number, number]): Item => ({
  ...block([x, y, z], [w, d, h]),
  detail: (k) => {
    const floors = Math.max(1, Math.floor((h - 12) / 9));
    const columns = Math.max(2, Math.floor((w - 2) / 9));
    const gap = w / columns;
    const size = Math.min(5, gap * 0.55);
    return (
      <>
        <On k={k} at={[x, y + d, z + h]}>
          {Array.from({ length: floors }, (_, row) =>
            Array.from({ length: columns }, (__, column) => (
              <path
                key={`${row}-${column}`}
                className="well"
                d={`M${(column + 0.5) * gap - size / 2} ${3 + row * 9}h${size}v5h${-size}z`}
              />
            )),
          )}
          <path className="ui" d={`M${w / 2 - 3} ${h}v-8h6v8z`} />
        </On>
      </>
    );
  },
});
