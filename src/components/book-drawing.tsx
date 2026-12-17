import type React from 'react';

import { createIso, fit } from '@/lib/isometric';

// A single book. On a book's page, one lit square on the cover is one point of its rating.
// The pages and the cover keep lifting apart and settling back.

const BOOK = { x: 0, y: 0, z: 0, w: 90, d: 62, h: 13 };
const COVER = 2.5;
const PAGE_INSET = 4;
const SPINE = 3;
// How far the parts lift above their resting place, in world units
const PAGES_LIFT = 7;
const COVER_LIFT = 16;

const STYLE = `
  .book-iso {
    --surface: hsl(var(--background));
    --ink: hsl(var(--foreground));
    --top: color-mix(in srgb, var(--surface), var(--ink) 3%);
    --left: color-mix(in srgb, var(--surface), var(--ink) 9%);
    --right: color-mix(in srgb, var(--surface), var(--ink) 15%);
    --edge: color-mix(in srgb, var(--surface), var(--ink) 55%);
    --etch: color-mix(in srgb, var(--surface), var(--ink) 34%);
    stroke-width: 1;
    stroke-linecap: round;
  }
  .book-iso path { vector-effect: non-scaling-stroke; }
  .book-iso .top { fill: var(--top); stroke: var(--edge); }
  .book-iso .left { fill: var(--left); }
  .book-iso .right { fill: var(--right); }
  .book-iso .edges { fill: none; stroke: var(--edge); }
  .book-iso .etch { fill: none; stroke: var(--etch); }
  .book-iso .lit { fill: var(--ink); stroke: var(--ink); }
  @media (prefers-reduced-motion: no-preference) {
    /* Both share one timing, so the cover always stays above the pages */
    .book-iso .pages { animation: book-pages 4s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
    .book-iso .cover { animation: book-cover 4s cubic-bezier(0.45, 0, 0.55, 1) infinite; }
  }
  @keyframes book-pages {
    0%, 15%, 90%, 100% { transform: translateY(0); }
    45%, 60% { transform: translateY(var(--pages-lift)); }
  }
  @keyframes book-cover {
    0%, 15%, 90%, 100% { transform: translateY(0); }
    45%, 60% { transform: translateY(var(--cover-lift)); }
  }
`;

type Projection = ReturnType<typeof createIso>;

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

type BookProps = {
  k: Projection;
  x: number;
  y: number;
  z: number;
  children?: React.ReactNode; // Painted on the cover, so it moves with it
};

function Book({ k, x, y, z, children }: BookProps) {
  const { w, d, h } = BOOK;
  const inner = { z: z + COVER, h: h - 2 * COVER };
  const pageEdge = x + w - PAGE_INSET;
  const pageLines = [1 / 3, 2 / 3]
    .map((part) => {
      const lineZ = inner.z + inner.h * part;
      return k.seg(k.iso(pageEdge, y, lineZ), k.iso(pageEdge, y + d - SPINE, lineZ));
    })
    .join('');
  const spineBands = [10, 15, w - 12]
    .map((dx) => k.seg(k.iso(x + dx, y + d, inner.z), k.iso(x + dx, y + d, inner.z + inner.h)))
    .join('');

  return (
    <>
      <Solid faces={k.slab({ x, y, z, w, d, h: COVER })} />
      <g className="pages">
        <Solid faces={k.slab({ x, y, ...inner, w: w - PAGE_INSET, d: d - SPINE })} />
        <path className="etch" d={pageLines} />
        <Solid faces={k.slab({ x, y: y + d - SPINE, ...inner, w, d: SPINE })} />
        <path className="etch" d={spineBands} />
      </g>
      <g className="cover">
        <Solid faces={k.slab({ x, y, z: z + h - COVER, w, d, h: COVER })} />
        {children}
      </g>
    </>
  );
}

export function BookDrawing({ rating }: { rating?: number }) {
  // The frame has to hold the cover at its highest point too
  const frame = fit([BOOK, { ...BOOK, z: COVER_LIFT }], { width: 256, pad: 2 });
  const k = createIso({ scale: frame.scale, origin: frame.origin });
  const rise = (dz: number) => `${k.shift(0, 0, dz).y}px`;
  const motion = {
    '--pages-lift': rise(PAGES_LIFT),
    '--cover-lift': rise(COVER_LIFT),
  } as React.CSSProperties;

  return (
    <svg
      className="book-iso h-auto w-full max-w-64"
      style={motion}
      role="img"
      aria-label={rating === undefined ? 'A book' : `A book rated ${rating} out of 5`}
      viewBox={`0 0 ${frame.width} ${frame.height}`}
    >
      <style>{STYLE}</style>
      <Book k={k} x={BOOK.x} y={BOOK.y} z={BOOK.z}>
        {rating !== undefined &&
          [0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              className={i < rating ? 'lit' : 'etch'}
              d={k.quad(12 + i * 11, BOOK.d - 16, 6, 6, BOOK.h)}
            />
          ))}
      </Book>
    </svg>
  );
}
