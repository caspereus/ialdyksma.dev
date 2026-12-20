import { type ReactNode } from 'react';

import { block, type Item, post, type Tint, Tinted } from '@/components/blog/story-illustration';
import { createIso } from '@/lib/isometric';

// Parts for the drawings on the share cards. Any scale does, as the card fits a drawing to its space.

export const k = createIso({ scale: 2 });

export type Point = [number, number];

/**
 * Flat art on a face. On a `left` face, x runs along the face and y down it. On a `top`, x and y run
 * along the ground.
 */
export const On = ({
  at,
  plane = 'left',
  children,
}: {
  at: [number, number, number];
  plane?: 'left' | 'top';
  children: ReactNode;
}) => <g transform={k.onPlane(plane, at)}>{children}</g>;

// Five rows of pixels, one string per letter, read left to right and top to bottom. Most are three
// wide, and the letters that need more are wider.
const GLYPHS: Record<string, string> = {
  A: '010101111101101',
  B: '110101110101110',
  C: '111100100100111',
  D: '110101101101110',
  E: '111100110100111',
  G: '111100101101111',
  I: '111010010010111',
  J: '001001001101111',
  K: '101101110101101',
  L: '100100100100111',
  M: '1000111011101011000110001',
  N: '10011101101110011001',
  O: '111101101101111',
  P: '111101111100100',
  R: '111101110101101',
  S: '111100111001111',
  T: '111010010010010',
  U: '101101101101111',
  F: '111100110100100',
  '0': '111101101101111',
  '1': '110010010010111',
  '3': '111001111001111',
  '5': '111100111001111',
  '8': '111101111101111',
  '.': '000000000000010',
  '-': '000000111000000',
  '%': '101001010100101',
  ' ': '000000000000000',
};

const glyphOf = (letter: string) => {
  const glyph = GLYPHS[letter];
  if (!glyph) throw new Error(`No pixel letter for "${letter}"`);
  return { glyph, width: glyph.length / 5 };
};

/** How wide a word is, with letters of a given pixel size. */
export const textWidth = (text: string, size: number) =>
  ([...text].reduce((sum, letter) => sum + glyphOf(letter).width + 1, 0) - 1) * size;

/** A word in pixel letters, as the image renderer has no font for text inside a drawing. */
export function PixelText({
  x,
  y,
  size,
  fill = 'var(--note)',
  children,
}: {
  x: number;
  y: number;
  size: number;
  fill?: string;
  children: string;
}) {
  const d = [...children].map((letter, i) => {
    const { glyph, width } = glyphOf(letter);
    const start = x + (i ? textWidth(children.slice(0, i), size) + size : 0);
    return [...glyph]
      .map((on, j) =>
        on === '1'
          ? `M${start + (j % width) * size} ${y + Math.floor(j / width) * size}h${size}v${size}h${-size}z`
          : '',
      )
      .join('');
  });
  // The thin line closes the seams between the pixels
  return <path d={d.join('')} fill={fill} stroke={fill} strokeWidth="0.3" />;
}

/** A tick or a cross, centred on (x, y). */
export const Mark = ({
  kind,
  x,
  y,
  size,
  stroke = 'var(--note)',
  width = 3,
}: {
  kind: 'tick' | 'cross';
  x: number;
  y: number;
  size: number;
  stroke?: string;
  width?: number;
}) => (
  <path
    d={
      kind === 'tick'
        ? `M${x - size} ${y}l${size * 0.7} ${size * 0.7}l${size * 1.3} ${-size * 1.4}`
        : `M${x - size} ${y - size}l${2 * size} ${2 * size}M${x + size} ${y - size}l${-2 * size} ${2 * size}`
    }
    fill="none"
    stroke={stroke}
    strokeWidth={width}
  />
);

/** A flat shape standing upright, `depth` thick. Its points are along x and up from the ground. */
export const cutout = (
  points: Point[],
  { x, y, z = 0, depth, tint }: { x: number; y: number; z?: number; depth: number; tint?: Tint },
  art?: ReactNode,
): Item => {
  const xs = points.map(([px]) => px);
  const zs = points.map(([, pz]) => pz);
  const at = (dy: number) =>
    k.face(points.map(([px, pz]): [number, number, number] => [x + px, y + dy, z + pz]));
  const layers = Math.ceil(depth * 2);
  return {
    box: {
      x: x + Math.min(...xs),
      y,
      z: z + Math.min(...zs),
      w: Math.max(...xs) - Math.min(...xs),
      d: depth,
      h: Math.max(...zs) - Math.min(...zs),
    },
    draw: () => (
      <Tinted tint={tint}>
        <path d={at(0)} fill="var(--right)" stroke="var(--edge)" strokeWidth="2" />
        {/* Drawn at every depth in between, the shape gets its thickness */}
        {Array.from({ length: layers }, (_, i) => (
          <path key={i} d={at((i / layers) * depth)} fill="var(--right)" />
        ))}
        <path d={at(depth)} fill="var(--left)" stroke="var(--edge)" />
        {art && <On at={[x, y + depth, z]}>{art}</On>}
      </Tinted>
    ),
  };
};

/** A standing window. Its contents are drawn from the top left corner below the title bar. */
export const windowPane = (
  { x, y, z = 0, w, h }: { x: number; y: number; z?: number; w: number; h: number },
  contents: ReactNode,
): Item => ({
  ...block([x, y, z], [w, 6, h]),
  detail: () => (
    <>
      <On at={[x, y + 6, z + h]}>
        <path d={`M0 12h${w}v${h - 12}h${-w}z`} fill="var(--top)" stroke="var(--edge)" />
        {[7, 14, 21].map((cx) => (
          <circle key={cx} cx={cx} cy="6" r="2" fill="var(--accent)" />
        ))}
      </On>
      <On at={[x, y + 6, z + h - 12]}>{contents}</On>
    </>
  ),
});

/** Lines of code: for each line, where its words start, how long they are, and which are blue. */
export const Code = ({
  x,
  y,
  lines,
  gap = 10,
}: {
  x: number;
  y: number;
  lines: [start: number, length: number, blue?: boolean][][];
  gap?: number;
}) => (
  <>
    {lines.flatMap((line, row) =>
      line.map(([start, length, blue]) => (
        <rect
          key={`${row}-${start}`}
          x={x + start}
          y={y + row * gap}
          width={length}
          height={gap * 0.45}
          rx={gap * 0.2}
          fill={blue ? 'var(--mark)' : 'var(--etch)'}
        />
      )),
    )}
  </>
);

/** A robot, about 46 tall, facing the viewer's left. */
export const robot = ({ x, y, z = 0 }: { x: number; y: number; z?: number }): Item[] => [
  block([x - 8, y - 4, z], [6, 8, 8]),
  block([x + 2, y - 4, z], [6, 8, 8]),
  block([x - 11, y - 7, z + 8], [22, 14, 15], 'accent'),
  block([x - 15, y - 3, z + 11], [4, 6, 11]),
  block([x + 11, y - 3, z + 11], [4, 6, 11]),
  {
    ...block([x - 13, y - 9, z + 23], [26, 18, 17]),
    detail: () => (
      <On at={[x - 13, y + 9, z + 40]}>
        <rect
          x="3.5"
          y="4"
          width="19"
          height="9"
          rx="3"
          fill="var(--surface)"
          stroke="var(--edge)"
        />
        <circle cx="9" cy="8.5" r="2" fill="var(--ink)" />
        <circle cx="17" cy="8.5" r="2" fill="var(--ink)" />
      </On>
    ),
  },
  post([x, y, z + 40], 1.2, 5),
  post([x, y, z + 45], 3, 5, 'accent'),
];

/** A phone lying flat. Its contents are drawn on its screen, from the corner of the phone. */
export const flatPhone = (
  { x, y, z = 0, w, d }: { x: number; y: number; z?: number; w: number; d: number },
  contents?: ReactNode,
): Item => {
  const faces = k.slab({ x, y, z, w, d, h: 7, r: 9 }, { frontEdge: false });
  return {
    box: { x, y, z, w, d, h: 7 },
    draw: () => (
      <>
        <path className="left" d={faces.left} />
        <path className="right" d={faces.right} />
        <path className="edges" d={faces.edges} />
        <path className="top" d={faces.top} />
        <path className="etch" d={k.outline(x + 4, y + 4, w - 8, d - 8, 6, z + 7)} />
        <On plane="top" at={[x, y, z + 7]}>
          {contents}
        </On>
      </>
    ),
  };
};
