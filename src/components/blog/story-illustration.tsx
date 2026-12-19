import { type ReactNode } from 'react';

import { type Box, line, type Projection, Solid } from '@/components/blog/post-illustration';
import { depthSort } from '@/lib/isometric';

// People and props for the figures that tell a story. A scene is a list of items in any order, and
// each one has a box that says where it stands, so that the nearer ones are drawn over the others.

const STYLE = `
  .story .tint .top { fill: var(--tint); stroke: color-mix(in srgb, var(--tint), #000 45%); }
  .story .tint .left { fill: color-mix(in srgb, var(--tint), #000 14%); }
  .story .tint .right { fill: color-mix(in srgb, var(--tint), #000 30%); }
  .story .tint .edges { stroke: color-mix(in srgb, var(--tint), #000 45%); }
`;

/** 'ink' is the dark of the part the story is about. Any other value is a colour. */
export type Tint = string | undefined;

export type Item = {
  box: Box;
  tint?: Tint;
  draw?: (k: Projection) => ReactNode; // In place of the box
  detail?: (k: Projection) => ReactNode; // On top of the box
};

export const Tinted = ({ tint, children }: { tint?: Tint; children: ReactNode }) => {
  if (!tint) return <g>{children}</g>;
  if (tint === 'ink') return <g className="shared">{children}</g>;
  return (
    <g className="tint" style={{ '--tint': tint } as React.CSSProperties}>
      {children}
    </g>
  );
};

export function Scene({ k, items }: { k: Projection; items: Item[] }) {
  return (
    <g className="story">
      <style>{STYLE}</style>
      {depthSort(items, (item) => item.box).map((item, i) => (
        <g key={i}>
          {item.draw ? (
            item.draw(k)
          ) : (
            <Tinted tint={item.tint}>
              <Solid faces={k.slab(item.box)} />
            </Tinted>
          )}
          {item.detail?.(k)}
        </g>
      ))}
    </g>
  );
}

export const block = (
  [x, y, z]: [number, number, number],
  [w, d, h]: [number, number, number],
  tint?: Tint,
): Item => ({ box: { x, y, z, w, d, h }, tint });

/** The ground of a scene. */
export const floor = (w: number, d: number): Item => block([0, 0, -3], [w, d, 3]);

type Facing = 'x' | 'y' | '-x' | '-y';
type Arm = 'down' | 'out' | 'up';

export type PersonProps = {
  x: number;
  y: number;
  z?: number;
  facing: Facing;
  arms?: [Arm, Arm]; // Their right arm, then their left
  walking?: boolean;
  hair?: 'short' | 'long' | 'curly';
  colors?: { shirt?: Tint; hair?: Tint; skin?: Tint; legs?: Tint };
};

const ARMS: Record<Arm, { b: number; z: number; d: number; h: number }> = {
  down: { b: -2, z: 14, d: 4, h: 12.5 },
  out: { b: -2, z: 21, d: 12, h: 3.5 },
  up: { b: -2, z: 23, d: 4, h: 16 },
};

/** A person made of blocks, about 40 tall, standing on (x, y). */
export function person({
  x,
  y,
  z = 0,
  facing,
  arms = ['down', 'down'],
  walking,
  hair = 'short',
  colors = {},
}: PersonProps): Item[] {
  // `a` runs across the body and `b` towards the front
  const part = (
    [a, b, up]: [number, number, number],
    [w, d, h]: [number, number, number],
    tint?: Tint,
  ): Item => {
    const at: Record<Facing, [number, number]> = {
      y: [x + a, y + b],
      '-y': [x - a - w, y - b - d],
      x: [x + b, y - a - w],
      '-x': [x - b - d, y + a],
    };
    const across = facing === 'y' || facing === '-y';
    return block([...at[facing], z + up], across ? [w, d, h] : [d, w, h], tint);
  };
  const stride = walking ? 3.5 : 0;
  const head = part([-4.5, -4.5, 27], [9, 9, 9], colors.skin);

  if (facing === 'x' || facing === 'y') {
    const onFace = (a: number, up: number): [number, number, number] =>
      facing === 'y' ? [x + a, y + 4.5, z + up] : [x + 4.5, y - a, z + up];
    head.detail = (k) => (
      <path
        d={[-2.2, 2.2].map((a) => line(k, onFace(a, 31.5), onFace(a, 33))).join('')}
        fill="none"
        stroke={colors.skin ? '#1d1715' : 'var(--ink)'}
        strokeWidth="2.2"
      />
    );
  }

  const items = [
    part([-4.5, -2.5 + stride, 0], [4, 5, 13], colors.legs),
    part([0.5, -2.5 - stride, 0], [4, 5, 13], colors.legs),
    part([-5, -3, 13], [10, 6, 14], colors.shirt),
    ...arms.map((arm, i) => {
      const { b, z: up, d, h } = ARMS[arm];
      return part([i ? 5 : -8, b, up], [3, d, h], colors.skin);
    }),
    head,
    part([-5, -5, 36], [10, 10, 3], colors.hair),
  ];
  if (hair === 'curly') items.push(part([-3.5, -3.5, 39], [7, 7, 3], colors.hair));
  if (hair === 'long') items.push(part([-5, -6.5, 24], [10, 2, 12], colors.hair));
  return items;
}

/** A round part standing on (x, y). */
export const post = (
  [x, y, z]: [number, number, number],
  radius: number,
  h: number,
  tint?: Tint,
): Item => ({
  box: { x: x - radius, y: y - radius, z, w: 2 * radius, d: 2 * radius, h },
  draw: (k) => (
    <Tinted tint={tint}>
      <Solid faces={k.cylinder({ x, y, z, radius, h })} />
    </Tinted>
  ),
});

/** A box with no lid. `children` goes inside, behind its front walls. */
export const crate = (box: Box, tint?: Tint, inside?: (k: Projection) => ReactNode): Item => ({
  box,
  draw: (k) => {
    const { outer, rim, innerLeft, innerRight } = k.openBox({ ...box, wall: 2, floor: 1 });
    return (
      <Tinted tint={tint}>
        <path className="right" d={innerRight} />
        <path className="left" d={innerLeft} />
        {inside && <Tinted>{inside(k)}</Tinted>}
        <path className="left" d={outer.left} />
        <path className="right" d={outer.right} />
        <path className="edges" d={outer.edges} />
        <path className="top" d={outer.top + rim} fillRule="evenodd" />
      </Tinted>
    );
  },
});

export type SheetProps = {
  x: number;
  y: number;
  z?: number;
  turn?: number; // In degrees
  rows?: number;
  tint?: Tint;
};

/** A sheet of paper lying flat with its middle at (x, y), turned a little, with a few lines on it. */
export function sheet({ x, y, z = 0, turn = 0, rows = 4, tint }: SheetProps): Item {
  const [w, d] = [11, 8 + rows * 2];
  const angle = (turn * Math.PI) / 180;
  const place = (a: number, b: number): [number, number] => [
    x + a * Math.cos(angle) - b * Math.sin(angle),
    y + a * Math.sin(angle) + b * Math.cos(angle),
  ];
  const corners = [
    [-w / 2, -d / 2],
    [w / 2, -d / 2],
    [w / 2, d / 2],
    [-w / 2, d / 2],
  ].map(([a, b]) => place(a, b));
  return {
    box: { x: x - 6, y: y - 6, z, w: 12, d: 12, h: 0.6 },
    draw: (k) => (
      <>
        <Tinted tint={tint}>
          <Solid faces={k.extrude(corners, z, 0.6)} />
        </Tinted>
        {Array.from({ length: rows }, (_, i) => {
          const b = -d / 2 + 4 + i * 2.6;
          const end = i === rows - 1 ? 0 : 3.2;
          return (
            <path
              key={i}
              className="etch"
              style={tint ? { stroke: 'var(--surface)' } : undefined}
              d={k.seg(k.iso(...place(-3.2, b), z + 0.6), k.iso(...place(end, b), z + 0.6))}
            />
          );
        })}
      </>
    ),
  };
}
