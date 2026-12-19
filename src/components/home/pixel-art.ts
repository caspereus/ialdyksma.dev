// Pictures drawn as cubes. Each is a grid of pixels given a thickness. They face the viewer, so that
// a shape stays readable, and show their tops and right sides.

export type RGB = [number, number, number];

type Cell = { color: RGB; depth: number };

type Pixel = (column: number, row: number) => Cell | undefined;

export type PixelArt = { width: number; height: number; faces: { fill: string; d: string }[] };

export const WHITE: RGB = [255, 255, 255];
export const BLACK: RGB = [0, 0, 0];

export const mix = (from: RGB, to: RGB, amount: number) =>
  from.map((channel, i) => Math.round(channel + (to[i] - channel) * amount)) as RGB;

const SIDE = 0.5; // How long a cube's sides look, next to a front of 1

/** Draws a picture of the given size in pixels. Depth is in cubes, towards the viewer. */
export function createPixelArt(columns: number, rows: number, pixel: Pixel): PixelArt {
  const cells = Array.from({ length: rows }, (_, row) =>
    Array.from({ length: columns }, (__, column) => pixel(column, row)),
  );
  const depthAt = (column: number, row: number) => cells[row]?.[column]?.depth ?? 0;
  const depth = Math.max(...cells.flat().map((cell) => cell?.depth ?? 0));
  const faces: PixelArt['faces'] = [];

  // From the back layer to the front one. Faces within a layer never overlap, so each colour is
  // a single path
  for (let layer = 0; layer < depth; layer++) {
    const paths = new Map<string, string>();
    const addFace = (color: RGB, d: string) => {
      const fill = `rgb(${color.join(' ')})`;
      paths.set(fill, (paths.get(fill) ?? '') + d);
    };

    cells.forEach((line, row) =>
      line.forEach((cell, column) => {
        if (!cell || cell.depth <= layer) return;
        // The front's top left corner. Each layer sits further down and to the left
        const x = column + (depth - layer - 1) * SIDE;
        const y = row + (layer + 1) * SIDE;

        if (depthAt(column, row - 1) <= layer) {
          addFace(mix(cell.color, WHITE, 0.45), `M${x} ${y}l${SIDE}-${SIDE}h1l-${SIDE} ${SIDE}z`);
        }
        if (depthAt(column + 1, row) <= layer) {
          addFace(
            mix(cell.color, BLACK, 0.3),
            `M${x + 1} ${y}l${SIDE}-${SIDE}v1l-${SIDE} ${SIDE}z`,
          );
        }
        if (cell.depth === layer + 1) addFace(cell.color, `M${x} ${y}h1v1h-1z`);
      }),
    );
    faces.push(...[...paths].map(([fill, d]) => ({ fill, d })));
  }

  return { width: columns + depth * SIDE, height: rows + depth * SIDE, faces };
}
