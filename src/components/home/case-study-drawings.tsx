import type React from 'react';

import {
  type Box,
  isoStyle,
  line,
  type Projection,
  Solid,
} from '@/components/blog/post-illustration';
import { createIso, fit } from '@/lib/isometric';

// Drawings for the case study cards on the home page. Blue marks the part each story is about.
// Parts are listed back to front.

const STYLE = `${isoStyle('card-iso', 'on')}
  .card-iso .panel { fill: var(--left); stroke: var(--edge); }
  .card-iso .side { fill: var(--right); stroke: var(--edge); }
  .card-iso .light { fill: var(--accent); }
`;

type DrawingProps = {
  bounds: Box[];
  width: number;
  children: (k: Projection) => React.ReactNode;
};

function Drawing({ bounds, width, children }: DrawingProps) {
  const frame = fit(bounds, { width, pad: 2 });
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${frame.width} ${frame.height}`}
      width={frame.width}
      height={frame.height}
      className="card-iso h-auto max-w-full"
    >
      <style>{STYLE}</style>
      {children(createIso(frame))}
    </svg>
  );
}

type SlabProps = Box & { k: Projection; r?: number };

const Slab = ({ k, r = 0, ...box }: SlabProps) => (
  <Solid faces={k.slab({ ...box, r }, { frontEdge: r === 0 })} />
);

/** A rectangle on the face of a box that looks along y. */
const onFront = (k: Projection, x: number, y: number, z: number, w: number, h: number) =>
  k.face([
    [x, y, z],
    [x + w, y, z],
    [x + w, y, z + h],
    [x, y, z + h],
  ]);

// ---- Futures: a candlestick chart that stands up ----
function FuturesDrawing() {
  const base = { x: 0, y: 0, z: 0, w: 178, d: 66, h: 6 };
  const body = 16;
  const y = 25;
  const candles = [
    { open: 16, close: 38, high: 46 },
    { open: 24, close: 52, high: 62 },
    { open: 20, close: 42, high: 56 },
    { open: 26, close: 62, high: 74 },
    { open: 32, close: 78, high: 92 },
    { open: 40, close: 98, high: 112 },
  ];

  return (
    <Drawing bounds={[base, { ...base, x: 150, y, w: body, d: body, h: 112 }]} width={300}>
      {(k) => (
        <>
          <Slab k={k} {...base} r={8} />
          {[12, 54].map((dy) => (
            <path key={dy} className="etch" d={line(k, [10, dy, 6], [168, dy, 6])} />
          ))}
          {candles.map(({ open, close, high }, i) => {
            const x = 11 + i * 28;
            const centre = { x: x + body / 2, y: y + body / 2, radius: 1.5 };
            return (
              <g key={x} className={i > 2 ? 'on' : undefined}>
                <Solid faces={k.cylinder({ ...centre, z: base.h, h: open - base.h })} />
                <Slab k={k} x={x} y={y} z={open} w={body} d={body} h={close - open} />
                <Solid faces={k.cylinder({ ...centre, z: close, h: high - close })} />
              </g>
            );
          })}
        </>
      )}
    </Drawing>
  );
}

// ---- Universal frontend: one card, on the web and on a phone ----
function UniversalDrawing() {
  const browser = { x: 0, y: 0, z: 0, w: 108, d: 84, h: 5 };
  const phone = { x: 120, y: 14, z: 0, w: 42, d: 82, h: 5 };
  const shared = (k: Projection, x: number, y: number, w: number) => (
    <g className="on">
      <Slab k={k} x={x} y={y} z={5} w={w} d={20} h={6} r={4} />
      <path className="etch" d={k.ring('z', [x + 9, y + 10, 11], 4.5)} />
      <path
        className="etch"
        d={
          line(k, [x + 18, y + 7, 11], [x + w - 5, y + 7, 11]) +
          line(k, [x + 18, y + 13, 11], [x + w - 10, y + 13, 11])
        }
      />
    </g>
  );

  return (
    <Drawing bounds={[browser, phone]} width={260}>
      {(k) => (
        <>
          <Slab k={k} {...browser} r={6} />
          {[8, 14, 20].map((x) => (
            <path key={x} className="edges" d={k.ring('z', [x, 7, 5], 1.8)} />
          ))}
          <path className="edges" d={line(k, [0, 14, 5], [108, 14, 5])} />
          {[24, 34, 44, 54].map((y) => (
            <path key={y} className="etch" d={line(k, [8, y, 5], [26, y, 5])} />
          ))}
          <path className="etch" d={k.outline(36, 50, 30, 26, 3, 5)} />
          <path className="etch" d={k.outline(71, 50, 30, 26, 3, 5)} />
          {shared(k, 36, 22, 65)}
          <Slab k={k} {...phone} r={8} />
          <path className="edges" d={k.outline(136, 18, 10, 3, 1.5, 5)} />
          <path className="etch" d={k.outline(125, 54, 32, 14, 3, 5)} />
          <path className="etch" d={k.outline(125, 73, 32, 14, 3, 5)} />
          {shared(k, 125, 27, 32)}
        </>
      )}
    </Drawing>
  );
}

// ---- Vending machines: a fleet whose screens all show the same update ----
function VendingDrawing() {
  const base = { x: 0, y: 0, z: 0, w: 164, d: 62, h: 5 };
  const machine = { y: 10, z: 5, w: 38, d: 34, h: 82 };
  const front = machine.y + machine.d;

  return (
    <Drawing bounds={[base, { ...machine, x: 12 }, { ...machine, x: 114 }]} width={260}>
      {(k) => (
        <>
          <Slab k={k} {...base} r={8} />
          {[12, 63, 114].map((x) => (
            <g key={x}>
              <Slab k={k} {...machine} x={x} />
              <g className="on">
                <path className="panel" d={onFront(k, x + 5, front, 54, 28, 26)} />
                {/* A download arrow: the update arrives on its own */}
                <path
                  className="edges"
                  d={
                    line(k, [x + 19, front, 75], [x + 19, front, 61]) +
                    line(k, [x + 14, front, 66], [x + 19, front, 61]) +
                    line(k, [x + 24, front, 66], [x + 19, front, 61])
                  }
                />
              </g>
              {[38, 26, 14].flatMap((z) =>
                [5, 20].map((dx) => (
                  <path
                    key={`${z}-${dx}`}
                    className="panel"
                    d={onFront(k, x + dx, front, z, 13, 7)}
                  />
                )),
              )}
            </g>
          ))}
        </>
      )}
    </Drawing>
  );
}

// ---- Flutter modules: Talk and Quiz, above the native app they go into ----
function ModulesDrawing() {
  const phone = { x: 0, y: 0, z: 0, w: 150, d: 78, h: 7 };
  const lift = 34;
  const talk = { x: 18, y: 15, w: 50, d: 48 };
  const quiz = { x: 82, y: 15, w: 50, d: 48 };
  const top = lift + 8;

  return (
    <Drawing bounds={[phone, { ...talk, z: lift, h: 8 }, { ...quiz, z: lift, h: 8 }]} width={300}>
      {(k) => (
        <>
          <Slab k={k} {...phone} r={12} />
          <path className="etch" d={k.outline(4, 4, 142, 70, 9, 7)} />
          <path className="edges" d={k.outline(8, 32, 3, 14, 1.5, 7)} />
          {[talk, quiz].map(({ x, y, w, d }) => (
            <g key={x} className="on">
              <path className="guide" d={k.outline(x, y, w, d, 8, 7)} />
              <path
                className="guide"
                d={
                  line(k, [x + 2, y + d - 2, lift], [x + 2, y + d - 2, 7]) +
                  line(k, [x + w - 2, y + d - 2, lift], [x + w - 2, y + d - 2, 7]) +
                  line(k, [x + w - 2, y + 2, lift], [x + w - 2, y + 2, 7])
                }
              />
              <Slab k={k} x={x} y={y} z={lift} w={w} d={d} h={8} r={8} />
            </g>
          ))}
          <g className="on">
            {/* Talk: a speech bubble */}
            <path
              className="top"
              d={k.face([
                [27, 24, top],
                [59, 24, top],
                [59, 46, top],
                [42, 46, top],
                [34, 54, top],
                [34, 46, top],
                [27, 46, top],
              ])}
            />
            {[35, 43, 51].map((x) => (
              <path key={x} className="light" d={k.ring('z', [x, 35, top], 1.8)} />
            ))}
            {/* Quiz: three answers, one of them picked */}
            {[23, 35, 47].map((y, i) => (
              <g key={y}>
                <path
                  className={i === 1 ? 'light' : 'edges'}
                  d={k.ring('z', [93, y + 4, top], 3.5)}
                />
                <path className="etch" d={line(k, [102, y + 4, top], [122, y + 4, top])} />
              </g>
            ))}
          </g>
        </>
      )}
    </Drawing>
  );
}

// ---- Batik: a printer partway through a kawung panel ----
function BatikDrawing() {
  const base = { x: 0, y: 0, z: 0, w: 150, d: 104, h: 8 };
  const cell = 24;
  const panel = { x: 27, y: 4, w: 4 * cell, d: 4 * cell };
  const railY = panel.y + 2 * cell; // Printed up to here
  const posts = [8, 134];
  const nozzle = 87;

  return (
    <Drawing bounds={[base, { x: 8, y: railY - 4, z: 8, w: 134, d: 8, h: 78 }]} width={300}>
      {(k) => (
        <>
          <Slab k={k} {...base} r={8} />
          <path className="guide" d={k.quad(panel.x, panel.y, panel.w, panel.d, 8)} />
          <g className="on">
            <Slab k={k} x={panel.x} y={panel.y} z={8} w={panel.w} d={2 * cell} h={3} />
            <g transform={k.onPlane('top', [panel.x, panel.y, 11])}>
              {Array.from({ length: 8 }, (_, i) => (
                <g
                  key={i}
                  transform={`translate(${((i % 4) + 0.5) * cell} ${(Math.floor(i / 4) + 0.5) * cell})`}
                >
                  {[45, 135, 225, 315].map((angle) => (
                    <ellipse
                      key={angle}
                      className="side"
                      cx="8"
                      rx="6.5"
                      ry="3.8"
                      transform={`rotate(${angle})`}
                    />
                  ))}
                </g>
              ))}
            </g>
          </g>
          {posts.map((x) => (
            <Slab key={x} k={k} x={x} y={railY - 4} z={8} w={8} d={8} h={70} />
          ))}
          <Slab k={k} x={8} y={railY - 4} z={78} w={134} d={8} h={8} />
          {/* The print head hangs from the rail, down to the panel */}
          <Slab k={k} x={nozzle - 4} y={railY - 1} z={14} w={8} d={5} h={28} />
          <Slab k={k} x={nozzle - 11} y={railY + 4} z={40} w={22} d={12} h={48} />
          <path className="etch" d={k.ring('y', [nozzle, railY + 16, 70], 7)} />
          <g className="on">
            <path className="panel" d={onFront(k, nozzle - 6, railY + 16, 46, 12, 9)} />
          </g>
        </>
      )}
    </Drawing>
  );
}

// ---- Pock: money on the phone, under a lock ----
function PockDrawing() {
  const phone = { x: 0, y: 0, z: 0, w: 136, d: 74, h: 7 };
  const lock = { x: 26, y: 26, z: 7, w: 46, d: 18, h: 38 };
  const centre = lock.x + lock.w / 2;
  const stacks = [
    { x: 92, y: 28, count: 5 },
    { x: 112, y: 42, count: 3 },
    { x: 88, y: 54, count: 2 },
  ];
  /** The shackle's outline on a plane of constant y. */
  const shackle = (k: Projection, y: number) => {
    const arc = (radius: number, reverse: boolean) => {
      const points = Array.from({ length: 17 }, (_, i) => {
        const angle = (i / 16) * Math.PI;
        return k.iso(centre + radius * Math.cos(angle), y, 59 + radius * Math.sin(angle));
      });
      const ends = [k.iso(centre + radius, y, 45), ...points, k.iso(centre - radius, y, 45)];
      return reverse ? ends.toReversed() : ends;
    };
    return k.pathOf([...arc(16, false), ...arc(10, true)]);
  };

  return (
    <Drawing bounds={[phone, { ...lock, h: 70 }]} width={260}>
      {(k) => (
        <>
          <Slab k={k} {...phone} r={12} />
          <path className="etch" d={k.outline(4, 4, 128, 66, 9, 7)} />
          <path className="edges" d={k.outline(8, 30, 3, 14, 1.5, 7)} />
          {/* Drawn at every depth in between, the shackle gets its thickness */}
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              d={shackle(k, 32 + i / 2)}
              className={i === 0 ? 'side' : undefined}
              style={i === 0 ? undefined : { fill: 'var(--right)' }}
            />
          ))}
          <path className="panel" d={shackle(k, 38)} />
          <Slab k={k} {...lock} />
          <path className="edges" d={k.ring('y', [centre, 44, 29], 4.5)} />
          <path className="edges" d={line(k, [centre, 44, 24.5], [centre, 44, 16])} />
          <g className="on">
            {stacks.map(({ x, y, count }) => (
              <g key={x}>
                {Array.from({ length: count }, (_, i) => (
                  <Solid key={i} faces={k.cylinder({ x, y, z: 7 + i * 5, radius: 10, h: 5 })} />
                ))}
                <path className="etch" d={k.ring('z', [x, y, 7 + count * 5], 6)} />
              </g>
            ))}
          </g>
        </>
      )}
    </Drawing>
  );
}

/** The case studies on the home page, in order, by slug. */
export const FEATURED_DRAWINGS: Record<string, () => React.ReactNode> = {
  'pintu-futures': FuturesDrawing,
  'ruangguru-universal-frontend': UniversalDrawing,
  'recharge-vending-sdk': VendingDrawing,
  'bahaso-flutter-modules': ModulesDrawing,
  'personal-plastic-batik': BatikDrawing,
  'personal-pock': PockDrawing,
};
