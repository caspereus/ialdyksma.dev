import { createPixelArt, mix, WHITE, type PixelArt } from '@/components/home/pixel-art';

// The companies' logos as 3D pixel art. Each is a grid of pixels given a thickness and drawn as
// cubes. They face the viewer, so that a logo keeps its shape, and show their tops and right sides.

/** Where a pixel lies between two opposite corners, in a few steps so that the pixels show. */
const step = (value: number, steps: number) =>
  Math.round(Math.min(Math.max(value, 0), 1) * steps) / steps;

// An open doorway, from blue to mint
const PINTU = ['...########...', '.############.', '##############', '####......####'];

const pintu = createPixelArt(14, 17, (column, row) => {
  const line = PINTU[row] ?? '###........###';
  if (line[column] !== '#') return undefined;
  const along = step((column * 0.8 + row * 0.45) / 17.6, 10);
  return { color: mix([42, 98, 240], [128, 247, 190], along), depth: 3 };
});

// The name on two lines, raised from a teal plate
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

const ruangguru = createPixelArt(23, 17, (column, row) => {
  const isCorner = (column === 0 || column === 22) && (row === 0 || row === 16);
  if (isCorner) return undefined;
  return RUANGGURU[row - 2]?.[column - 2] === '#'
    ? { color: WHITE, depth: 3 }
    : { color: [72, 172, 186], depth: 2 };
});

// A bolt of two triangles, with signal waves beside it
const RECHARGE = [
  '..###....#....',
  '.#......##....',
  '#..##..###....',
  '..#....###....',
  '......####....',
  '.....####.....',
  '....#####.....',
  '...######.....',
  '..#######.....',
  '.......#######',
  '.......######.',
  '.......#####..',
  '.......####...',
  '......####....',
  '......###.....',
  '......###.....',
  '......##......',
  '......#.......',
];

const recharge = createPixelArt(14, 18, (column, row) =>
  RECHARGE[row][column] === '#'
    ? { color: mix([190, 218, 62], [98, 176, 58], step(row / 17, 8)), depth: 3 }
    : undefined,
);

// A "b" of two circles, the lighter one in front
const bahaso = createPixelArt(9, 18, (column, row) => {
  const x = column + 0.5;
  const y = row + 0.5;
  const radius = 4.5;
  const isInCircle = (centre: number) => Math.hypot(x - radius, y - centre) <= radius;
  if (isInCircle(13.5)) return { color: [166, 200, 232], depth: 4 };
  const isStem = x < radius && y > 4.5 && y < 13.5;
  return isStem || isInCircle(4.5) ? { color: [76, 166, 220], depth: 3 } : undefined;
});

// A heart, for what I build on my own
const PERSONAL = [
  '..###...###..',
  '.#####.#####.',
  '#############',
  '#############',
  '#############',
  '.###########.',
  '..#########..',
  '...#######...',
  '....#####....',
  '.....###.....',
  '......#......',
];

const personal = createPixelArt(13, 11, (column, row) =>
  PERSONAL[row][column] === '#'
    ? { color: mix([255, 138, 120], [222, 62, 92], step(row / 10, 6)), depth: 3 }
    : undefined,
);

// The accent colours the tile behind the logo
export const COMPANY_BRANDS: Partial<Record<string, { logo: PixelArt; accent: string }>> = {
  Pintu: { logo: pintu, accent: '#2a62f0' },
  Ruangguru: { logo: ruangguru, accent: '#2fa3b3' },
  ReCharge: { logo: recharge, accent: '#7cb83a' },
  Bahaso: { logo: bahaso, accent: '#4ca6dc' },
  'Personal projects': { logo: personal, accent: '#de3e5c' },
};
