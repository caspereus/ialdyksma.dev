import { Children, isValidElement, type ReactNode } from 'react';

import { FlatText, Label, Name } from '@/components/blog/universal-illustration';

// Turns an isometric drawing into a plain SVG image. The image renderer behind /og knows no CSS
// variables, color-mix() or non-scaling strokes, so this works out every colour and width itself.

type Rgb = [number, number, number];
type Matrix = [number, number, number, number, number, number];
type Paint = Record<string, string | number>;
type Props = Record<string, unknown> & { children?: ReactNode };

const SURFACE: Rgb = [255, 255, 255];
const INK: Rgb = [23, 23, 23];
const ACCENT: Rgb = [15, 130, 255];

const mix = (from: Rgb, to: Rgb, percent: number) =>
  from.map((value, i) => value + ((to[i] - value) * percent) / 100) as Rgb;

// The same colours as isoStyle() gives the drawings on the site in light mode
const GREY: Record<string, Rgb> = {
  surface: SURFACE,
  ink: INK,
  accent: ACCENT,
  top: SURFACE,
  left: mix(SURFACE, INK, 3),
  right: mix(SURFACE, INK, 7),
  edge: mix(SURFACE, INK, 36),
  etch: mix(SURFACE, INK, 18),
  fill: mix(SURFACE, INK, 9),
  note: mix(SURFACE, INK, 68),
  mark: mix(SURFACE, ACCENT, 60),
};

const BLUE: Record<string, Rgb> = {
  ...GREY,
  top: mix(SURFACE, ACCENT, 12),
  left: mix(SURFACE, ACCENT, 20),
  right: mix(SURFACE, ACCENT, 32),
  edge: ACCENT,
  etch: ACCENT,
};

const LIT = 'color-mix(in oklab, var(--top), var(--accent) 32%)';
const MARK = 'var(--mark)';

const CLASSES: Record<string, Paint> = {
  top: { fill: 'var(--top)', stroke: 'var(--edge)' },
  left: { fill: 'var(--left)' },
  right: { fill: 'var(--right)' },
  edges: { fill: 'none', stroke: 'var(--edge)' },
  etch: { fill: 'none', stroke: 'var(--etch)' },
  guide: { fill: 'none', stroke: 'var(--edge)', strokeDasharray: '2.5 2.5' },
  well: { fill: 'var(--left)', stroke: 'var(--etch)' },
  ui: { fill: 'var(--fill)' },
  lit: { fill: LIT, stroke: 'var(--accent)' },
  bright: { fill: 'none', stroke: 'var(--accent)', strokeWidth: 2 },
  mark: { fill: MARK },
  panel: { fill: 'var(--left)', stroke: 'var(--edge)' },
  side: { fill: 'var(--right)', stroke: 'var(--edge)' },
  light: { fill: 'var(--accent)' },
};

const ACCENT_CLASSES = ['shared', 'on'];
const SHAPES = ['path', 'circle', 'ellipse', 'rect'];
const GEOMETRY = ['d', 'cx', 'cy', 'r', 'rx', 'ry', 'x', 'y', 'width', 'height'];
const PAINT = ['fill', 'stroke', 'strokeWidth', 'strokeDasharray', 'fillRule'];
// Too small to read on a share card. Names are kept, and the card sets them in its own type
const WORDS: unknown[] = [Label, FlatText, 'text', 'style', 'figcaption'];

function resolveColor(value: string, roles: Record<string, Rgb>): string {
  const names = [...value.matchAll(/var\(--(\w+)\)/g)].map(([, name]) => roles[name]);
  if (!names.length) return value;
  const percent = /(\d+(?:\.\d+)?)%/.exec(value);
  const color = names[1] && percent ? mix(names[0], names[1], Number(percent[1])) : names[0];
  return `rgb(${color.map(Math.round).join(',')})`;
}

const multiply = ([a, b, c, d, e, f]: Matrix, [g, h, i, j, k, l]: Matrix): Matrix => [
  a * g + c * h,
  b * g + d * h,
  a * i + c * j,
  b * i + d * j,
  a * k + c * l + e,
  b * k + d * l + f,
];

function parseTransform(value: string): Matrix {
  return [...value.matchAll(/(\w+)\(([^)]*)\)/g)].reduce<Matrix>(
    (matrix, [, name, args]) => {
      const n = args
        .trim()
        .split(/[\s,]+/)
        .map(Number);
      const angle = (n[0] * Math.PI) / 180;
      const steps: Record<string, () => Matrix> = {
        matrix: () => n as Matrix,
        translate: () => [1, 0, 0, 1, n[0], n[1] ?? 0],
        scale: () => [n[0], 0, 0, n[1] ?? n[0], 0, 0],
        rotate: () => [Math.cos(angle), Math.sin(angle), -Math.sin(angle), Math.cos(angle), 0, 0],
      };
      if (!steps[name]) throw new Error(`Unsupported transform in a drawing: ${name}`);
      return multiply(matrix, steps[name]());
    },
    [1, 0, 0, 1, 0, 0],
  );
}

type Shape = { tag: string; geometry: Paint; paint: Paint; matrix: Matrix };
/** A name under a part, centred on (x, y). */
type Caption = { text: string; x: number; y: number };
type Drawn = { shapes: Shape[]; captions: Caption[] };
type Context = { roles: Record<string, Rgb>; paint: Paint; matrix: Matrix };

function collect(node: ReactNode, context: Context, drawn: Drawn) {
  Children.forEach(node, (child) => {
    if (!isValidElement<Props>(child) || WORDS.includes(child.type)) return;
    const { type, props } = child;
    if (type === Name) {
      const { k, x, y, children } = props as unknown as Parameters<typeof Name>[0];
      const [px, py] = k.iso(x, y, 0);
      const [a, b, c, d, e, f] = context.matrix;
      drawn.captions.push({ text: children, x: a * px + c * py + e, y: b * px + d * py + f });
      return;
    }
    // The parts of a drawing are plain functions with no hooks, so they can be called directly
    if (typeof type === 'function') {
      collect((type as (props: Props) => ReactNode)(props), context, drawn);
      return;
    }

    const classes = String(props.className ?? '').split(' ');
    const roles = classes.some((name) => ACCENT_CLASSES.includes(name)) ? BLUE : context.roles;
    const own = Object.fromEntries(
      PAINT.flatMap((key) => (key in props ? [[key, props[key]]] : [])),
    );
    // In the order CSS applies them: attributes, then classes, then inline styles
    const paint: Paint = Object.assign(
      {},
      context.paint,
      own,
      ...classes.map((name) => CLASSES[name]),
      props.style,
    );
    for (const key of ['fill', 'stroke']) {
      if (key in paint) paint[key] = resolveColor(String(paint[key]), roles);
    }
    const matrix = props.transform
      ? multiply(context.matrix, parseTransform(String(props.transform)))
      : context.matrix;

    if (SHAPES.includes(String(type))) {
      const geometry = Object.fromEntries(
        GEOMETRY.flatMap((key) => (key in props ? [[key, props[key] as string]] : [])),
      );
      drawn.shapes.push({ tag: String(type), geometry, paint, matrix });
    }
    collect(props.children, { roles, paint, matrix }, drawn);
  });
}

/** The corners of every solid, and the ends and control points of the curves between them. */
function measure(shapes: Shape[]) {
  const points = shapes.flatMap(({ geometry, matrix: [a, b, c, d, e, f] }) => {
    const path = String(geometry.d ?? '');
    if (!path || /[^MLCZ\d\s.,-]/.test(path)) return [];
    const numbers = (path.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number);
    return Array.from({ length: numbers.length / 2 }, (_, i) => {
      const [x, y] = [numbers[2 * i], numbers[2 * i + 1]];
      return [a * x + c * y + e, b * x + d * y + f];
    });
  });
  const xs = points.map(([x]) => x);
  const ys = points.map(([, y]) => y);
  const [x, y] = [Math.min(...xs), Math.min(...ys)];
  return { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y };
}

const attributes = (values: Paint) =>
  Object.entries(values)
    .map(([key, value]) => `${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}="${value}"`)
    .join(' ');

/** Draws `drawing` as large as fits in the given size, every line `stroke` px wide. */
export function renderDrawing(
  drawing: ReactNode,
  { maxWidth, maxHeight, stroke = 2 }: { maxWidth: number; maxHeight: number; stroke?: number },
) {
  const drawn: Drawn = { shapes: [], captions: [] };
  collect(drawing, { roles: GREY, paint: {}, matrix: [1, 0, 0, 1, 0, 0] }, drawn);
  const { shapes } = drawn;

  const box = measure(shapes);
  const scale = Math.min(
    (maxWidth - 2 * stroke) / box.width,
    (maxHeight - 2 * stroke) / box.height,
  );
  const pad = stroke / scale;
  const body = shapes.map(({ tag, geometry, paint, matrix }) => {
    const [a, b, c, d] = matrix;
    const unit = stroke / (scale * Math.sqrt(Math.abs(a * d - b * c)));
    const { strokeWidth = 1, strokeDasharray, ...rest } = paint;
    const line: Paint = { strokeWidth: Number(strokeWidth) * unit };
    if (strokeDasharray) {
      line.strokeDasharray = String(strokeDasharray)
        .split(' ')
        .map((length) => Number(length) * unit)
        .join(' ');
    }
    const colors = { fill: rest.fill ?? 'black', stroke: rest.stroke ?? 'none' };
    const rule: Paint = rest.fillRule ? { fillRule: rest.fillRule } : {};
    return `<${tag} ${attributes({ ...geometry, ...colors, ...rule, ...line })} transform="matrix(${matrix.join(' ')})"/>`;
  });

  const width = Math.round((box.width + 2 * pad) * scale);
  const height = Math.round((box.height + 2 * pad) * scale);
  const viewBox = [box.x - pad, box.y - pad, box.width + 2 * pad, box.height + 2 * pad].join(' ');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${viewBox}" stroke-linecap="round" stroke-linejoin="round">${body.join('')}</svg>`;
  return {
    src: `data:image/svg+xml;base64,${Buffer.from(svg).toString('base64')}`,
    width,
    height,
    captions: drawn.captions.map(({ text, x, y }) => ({
      text,
      x: (x - box.x + pad) * scale,
      y: (y - box.y + pad) * scale,
    })),
  };
}
