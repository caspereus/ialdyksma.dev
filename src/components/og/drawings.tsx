import { type ReactNode } from 'react';

import { BATIK_FIGURES } from '@/components/blog/batik-illustration';
import { line } from '@/components/blog/post-illustration';
import { block, person, post, Scene, Tinted } from '@/components/blog/story-illustration';
import { FEATURED_DRAWINGS } from '@/components/home/case-study-drawings';
import {
  Code,
  cutout,
  flatPhone,
  k,
  Mark,
  On,
  PixelText,
  type Point,
  robot,
  textWidth,
  windowPane,
} from '@/components/og/kit';

// The drawing on each share card. People see it before they have read anything, so each one shows
// a thing they already know from the title: a calendar for a weekend, a signpost for a choice.

// ---- Home: a laptop with code on it, and Aldy waving from the keyboard ----
export function HomeDrawing() {
  const base = { w: 136, d: 84 };
  return (
    <>
      <Scene
        k={k}
        items={[
          {
            ...block([0, 0, 0], [base.w, base.d, 6]),
            detail: () => (
              <On plane="top" at={[0, 0, 6]}>
                {[0, 1, 2].flatMap((row) =>
                  Array.from({ length: 10 }, (_, i) => (
                    <rect
                      key={`${row}-${i}`}
                      x={10 + i * 11.8}
                      y={14 + row * 11}
                      width="9.5"
                      height="8.5"
                      rx="1.5"
                      className="ui"
                    />
                  )),
                )}
                <rect x="42" y="52" width="46" height="26" rx="3" className="well" />
              </On>
            ),
          },
          {
            ...block([0, 0, 6], [base.w, 5, 90]),
            detail: () => (
              <On at={[0, 5, 96]}>
                <rect
                  x="5"
                  y="5"
                  width="126"
                  height="79"
                  rx="2"
                  fill="var(--surface)"
                  stroke="var(--edge)"
                />
                <g>
                  <path
                    d="M34 24l-14 15l14 15M102 24l14 15l-14 15"
                    fill="none"
                    stroke="var(--note)"
                    strokeWidth="3.5"
                  />
                  <path d="M77 18L59 60" fill="none" stroke="var(--accent)" strokeWidth="3.5" />
                </g>
                <rect x="20" y="70" width="44" height="5" rx="2.5" fill="var(--mark)" />
                <rect x="70" y="70" width="26" height="5" rx="2.5" fill="var(--etch)" />
              </On>
            ),
          },
          ...person({ x: 112, y: 66, z: 6, facing: 'y', arms: ['up', 'down'], shirt: 'accent' }),
        ]}
      />
    </>
  );
}

// ---- AI words: a stack of books with the words on their spines, and a robot on top ----
function AiBooksDrawing() {
  const books = [
    { text: 'TOKEN', x: 0, y: 0 },
    { text: 'AGENT', x: 8, y: 0, blue: true },
    { text: 'RAG', x: 2, y: 0 },
    { text: 'LLM', x: 7, y: 0, blue: true },
  ];
  const size = { w: 104, d: 62, h: 22 };
  return (
    <Scene
      k={k}
      items={[
        ...books.map(({ text, x, y, blue }, i) => {
          const z = i * size.h;
          return {
            ...block([x, y, z], [size.w, size.d, size.h], blue ? 'accent' : undefined),
            detail: () => (
              <>
                {/* The pages, between the two covers */}
                <path
                  d={k.face([
                    [x + size.w, y, z + 4],
                    [x + size.w, y + size.d - 4, z + 4],
                    [x + size.w, y + size.d - 4, z + size.h - 4],
                    [x + size.w, y, z + size.h - 4],
                  ])}
                  fill="var(--surface)"
                  stroke="var(--edge)"
                />
                {[9, 13].map((up) => (
                  <path
                    key={up}
                    className="etch"
                    d={line(k, [x + size.w, y, z + up], [x + size.w, y + size.d - 4, z + up])}
                  />
                ))}
                <On at={[x, y + size.d, z + size.h]}>
                  <PixelText x={14} y={4.5} size={2.6} fill={blue ? 'var(--accent)' : undefined}>
                    {text}
                  </PixelText>
                </On>
              </>
            ),
          };
        }),
        ...robot({ x: 56, y: 34, z: 4 * size.h }),
      ]}
    />
  );
}

// ---- Ariva: a calendar open at the weekend, and the exam app that came out of it ----
function WeekendDrawing() {
  const days = ['SAT', 'SUN'];
  return (
    <Scene
      k={k}
      items={[
        {
          ...block([0, 0, 0], [116, 8, 92]),
          detail: () => (
            <On at={[0, 8, 92]}>
              <g className="shared">
                <path d="M0 0h116v22h-116z" fill="var(--left)" stroke="var(--edge)" />
              </g>
              {[22, 46, 70, 94].map((cx) => (
                <circle key={cx} cx={cx} cy="11" r="4" fill="var(--accent)" />
              ))}
              {days.map((day, i) => (
                <g key={day}>
                  <rect
                    x={7 + i * 53}
                    y="30"
                    width="49"
                    height="54"
                    fill="var(--surface)"
                    stroke="var(--edge)"
                  />
                  <PixelText x={7 + i * 53 + (49 - textWidth(day, 3.4)) / 2} y={36} size={3.4}>
                    {day}
                  </PixelText>
                  <Mark
                    kind="tick"
                    x={31 + i * 53}
                    y={69}
                    size={8}
                    stroke="var(--accent)"
                    width={3.5}
                  />
                </g>
              ))}
            </On>
          ),
        },
        {
          ...block([130, 12, 0], [54, 7, 100]),
          detail: () => (
            <On at={[130, 19, 100]}>
              <rect x="4" y="5" width="46" height="90" rx="4" className="top" />
              <Code x={9} y={13} lines={[[[0, 36]], [[0, 24]]]} gap={8} />
              {['A', 'B', 'C'].map((letter, i) => (
                <g key={letter} className={i === 1 ? 'shared' : undefined}>
                  <rect
                    x="9"
                    y={34 + i * 19}
                    width="36"
                    height="14"
                    rx="3"
                    fill="var(--left)"
                    stroke="var(--edge)"
                  />
                  <PixelText
                    x={13}
                    y={37 + i * 19}
                    size={1.6}
                    fill={i === 1 ? 'var(--accent)' : undefined}
                  >
                    {letter}
                  </PixelText>
                  {i === 1 && (
                    <Mark
                      kind="tick"
                      x={36}
                      y={41 + i * 19}
                      size={3.5}
                      stroke="var(--accent)"
                      width={2}
                    />
                  )}
                </g>
              ))}
            </On>
          ),
        },
      ]}
    />
  );
}

// ---- Duolingo: every wrong answer is a step up to the right one ----
function StepsDrawing() {
  const step = { w: 44, d: 56, rise: 32 };
  const last = 3;
  return (
    <Scene
      k={k}
      items={[
        ...[0, 1, 2, 3].map((i) => {
          const h = 28 + i * step.rise;
          return {
            ...block([i * step.w, 0, 0], [step.w, step.d, h], i === last ? 'accent' : undefined),
            detail: () => (
              <On at={[i * step.w, step.d, h]}>
                <Mark
                  kind={i === last ? 'tick' : 'cross'}
                  x={step.w / 2}
                  y={i === last ? 19 : 15}
                  size={i === last ? 11 : 7}
                  stroke={i === last ? 'var(--accent)' : undefined}
                  width={4}
                />
              </On>
            ),
          };
        }),
        ...person({
          x: (last + 0.5) * step.w,
          y: step.d / 2,
          z: 28 + last * step.rise,
          facing: 'y',
          arms: ['up', 'up'],
          shirt: 'accent',
        }),
      ]}
    />
  );
}

// ---- Testing: a bug in the app, under a magnifying glass ----
function BugDrawing() {
  const lens = { x: 78, y: 66, radius: 44 };
  return (
    <Scene
      k={k}
      items={[
        {
          ...block([0, 0, 0], [164, 118, 6]),
          detail: () => (
            <On plane="top" at={[0, 0, 6]}>
              <path d="M0 14h164" className="edges" />
              {[8, 16, 24].map((cx) => (
                <circle key={cx} cx={cx} cy="7" r="2.5" fill="var(--accent)" />
              ))}
              <rect x="10" y="22" width="50" height="10" rx="2" className="ui" />
              <rect x="10" y="94" width="36" height="14" rx="2" className="ui" />
              <rect x="126" y="22" width="28" height="30" rx="2" className="ui" />
              <rect x="126" y="94" width="28" height="14" rx="2" className="ui" />
            </On>
          ),
        },
        {
          box: { x: lens.x - 44, y: lens.y - 44, z: 6, w: 88, d: 88, h: 8 },
          draw: () => {
            const faces = k.cylinder({ ...lens, z: 6, h: 8 });
            return (
              <>
                <Tinted tint="accent">
                  <path className="left" d={faces.left} />
                  <path className="right" d={faces.right} />
                  <path className="edges" d={faces.edges} />
                  <path className="top" d={faces.top} />
                </Tinted>
                <On plane="top" at={[lens.x, lens.y, 14]}>
                  <circle r="36" fill="var(--surface)" stroke="var(--accent)" />
                  {/* Looking up the screen, so that it stands upright in the picture */}
                  <g transform="rotate(-45)">
                    <path
                      d="M-12 -4l-12 -8M-13 5h-14M-12 13l-11 9M12 -4l12 -8M13 5h14M12 13l11 9M-4 -19l-6 -9M4 -19l6 -9"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="2.2"
                    />
                    <circle cy="-14" r="8" fill="var(--accent)" />
                    <ellipse cy="6" rx="14" ry="18" className="lit" />
                    <path d="M0 -12V24" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
                    {[
                      [-7, 0],
                      [7, 0],
                      [-6, 12],
                      [6, 12],
                    ].map(([cx, cy]) => (
                      <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="2.5" fill="var(--accent)" />
                    ))}
                  </g>
                </On>
              </>
            );
          },
        },
        block([lens.x + 43, lens.y - 7, 6], [66, 14, 8], 'accent'),
      ]}
    />
  );
}

// ---- Linting: a robot writes code, and the check is as quick as lightning ----
function FastLintDrawing() {
  const bolt: Point[] = [
    [26, 92],
    [0, 40],
    [20, 40],
    [10, 0],
    [48, 54],
    [27, 54],
    [46, 92],
  ];
  return (
    <Scene
      k={k}
      items={[
        windowPane(
          { x: 0, y: 0, w: 122, h: 100 },
          <>
            <Code
              x={26}
              y={10}
              gap={12}
              lines={[
                [
                  [0, 20, true],
                  [25, 34],
                ],
                [
                  [10, 30],
                  [45, 18, true],
                ],
                [[10, 46]],
                [
                  [10, 18, true],
                  [33, 30],
                ],
                [[0, 26]],
                [
                  [0, 20, true],
                  [25, 40],
                ],
              ]}
            />
            {Array.from({ length: 6 }, (_, i) => (
              <Mark
                key={i}
                kind="tick"
                x={13}
                y={12.5 + i * 12}
                size={4}
                stroke="var(--accent)"
                width={2}
              />
            ))}
          </>,
        ),
        ...robot({ x: 34, y: 58 }),
        cutout(bolt, { x: 124, y: 14, depth: 12, tint: 'accent' }),
      ]}
    />
  );
}

// ---- Images: a picture that has only loaded halfway ----
function SlowImageDrawing() {
  return (
    <Scene
      k={k}
      items={[
        windowPane(
          { x: 0, y: 0, w: 160, h: 122 },
          <>
            <rect x="10" y="9" width="140" height="78" className="well" strokeDasharray="4 4" />
            <g className="shared">
              <path d="M10 9h140v42h-140z" fill="var(--top)" />
            </g>
            <circle cx="122" cy="26" r="9" fill="var(--surface)" />
            {/* The mountains stop where the loading did */}
            <path
              d="M26 51L62 17L98 51zM88 51L108 33L128 51z"
              fill="var(--mark)"
              stroke="var(--accent)"
            />
            <path d="M10 9h140v42h-140z" className="edges" />
            <PixelText x={80 - textWidth('35%', 3.6) / 2} y={61} size={3.6}>
              35%
            </PixelText>
            <rect x="10" y="94" width="140" height="8" rx="4" className="ui" />
            <rect x="10" y="94" width="49" height="8" rx="4" fill="var(--accent)" />
          </>,
        ),
      ]}
    />
  );
}

// ---- Crypto: a phone with a price chart, melting into a puddle ----
function MeltingPhoneDrawing() {
  const phone = { w: 74, h: 122, lift: 20 };
  const puddle = Array.from({ length: 72 }, (_, i): [number, number, number] => {
    const angle = (i / 72) * 2 * Math.PI;
    const wave = 1 + 0.08 * Math.sin(5 * angle) + 0.06 * Math.sin(3 * angle + 1);
    return [37 + 66 * wave * Math.cos(angle), 12 + 44 * wave * Math.sin(angle), 0];
  });
  const candles = [
    [12, 60, 16],
    [24, 46, 22],
    [36, 52, 14],
    [48, 30, 28],
    [60, 18, 30],
  ];
  return (
    <>
      <g className="shared">
        <path className="top" d={k.face(puddle)} />
      </g>
      <Scene
        k={k}
        items={[
          {
            ...block([0, 0, phone.lift], [phone.w, 10, phone.h]),
            detail: () => (
              <On at={[0, 10, phone.lift + phone.h]}>
                <rect
                  x="5"
                  y="6"
                  width="64"
                  height="112"
                  rx="5"
                  fill="var(--surface)"
                  stroke="var(--edge)"
                />
                {candles.map(([cx, top, h], i) => (
                  <g key={cx}>
                    <path
                      d={`M${cx} ${top - 6}v${h + 12}`}
                      fill="none"
                      stroke={i === 2 ? 'var(--edge)' : 'var(--accent)'}
                      strokeWidth="1.5"
                    />
                    <rect
                      x={cx - 4}
                      y={top}
                      width="8"
                      height={h}
                      fill={i === 2 ? 'var(--etch)' : 'var(--mark)'}
                    />
                  </g>
                ))}
                {/* It starts to run below the chart, and drips down to the puddle */}
                <g className="shared">
                  <path
                    d="M0 94q8 -10 17 0t18 0t18 0t21 -2v46q0 5 -5 5t-5 -5v-10q0 -5 -5 -5t-5 5v19q0 6 -6 6t-6 -6v-22q0 -5 -5 -5t-5 5v8q0 5 -5 5t-5 -5v-7q0 -5 -4 -5t-4 5v20q0 5 -5 5t-5 -5z"
                    fill="var(--top)"
                    stroke="var(--edge)"
                  />
                </g>
              </On>
            ),
          },
        ]}
      />
    </>
  );
}

// ---- Two roles: a signpost with a way to each ----
function SignpostDrawing() {
  const board = { w: 108, h: 26 };
  const words = { x: 8, y: 6, size: 2.8 };
  const right: Point[] = [
    [0, 0],
    [board.w, 0],
    [board.w + 16, board.h / 2],
    [board.w, board.h],
    [0, board.h],
  ];
  const left = right.map(([x, z]): Point => [board.w - x, z]);
  return (
    <>
      <Scene k={k} items={[block([0, 0, -4], [128, 74, 4]), post([64, 22, 0], 4, 62)]} />
      <Scene
        k={k}
        items={[
          post([64, 22, 62], 4, 66),
          cutout(
            right,
            { x: 14, y: 26, z: 90, depth: 5, tint: 'accent' },
            <PixelText x={words.x} y={-board.h + words.y} size={words.size} fill="var(--accent)">
              PLATFORM
            </PixelText>,
          ),
          cutout(
            left,
            { x: 6, y: 26, z: 56, depth: 5 },
            <PixelText x={words.x + 4} y={-board.h + words.y} size={words.size}>
              PRODUCT
            </PixelText>,
          ),
        ]}
      />
      <Scene
        k={k}
        items={person({ x: 102, y: 54, facing: '-x', arms: ['down', 'up'], shirt: 'accent' })}
      />
    </>
  );
}

// ---- Rust: the gear with its R, and everyone carrying their boxes onto it ----
function RustDrawing() {
  const centre = 88;
  const teeth = 14;
  const gear = Array.from({ length: teeth }, (_, i) =>
    [
      [-0.5, 78],
      [-0.28, 90],
      [0.02, 90],
      [0.24, 78],
    ].map(([step, radius]): Point => {
      const angle = ((i + step) / teeth) * 2 * Math.PI;
      return [centre + radius * Math.cos(angle), centre + radius * Math.sin(angle)];
    }),
  ).flat();
  // Each wall paints on its own, far ones first, so that a tooth covers what is behind it
  const walls = gear
    .map(([x1, y1], i) => {
      const [x2, y2] = gear[(i + 1) % gear.length];
      return { x1, y1, x2, y2, facing: { x: y2 - y1, y: x1 - x2 } };
    })
    .filter(({ facing }) => facing.x + facing.y > 0)
    .sort((a, b) => a.x1 + a.x2 + a.y1 + a.y2 - (b.x1 + b.x2 + b.y1 + b.y2));
  const movers = [
    { x: 28, y: 92, hair: 'short' },
    { x: 62, y: 24, hair: 'long' },
    { x: 150, y: 50, hair: 'curly' },
  ] as const;

  return (
    <>
      <Tinted tint="accent">
        {walls.map(({ x1, y1, x2, y2, facing }) => (
          <path
            key={`${x1}-${y1}`}
            className={facing.x > facing.y ? 'side' : 'panel'}
            d={k.face([
              [x1, y1, 0],
              [x2, y2, 0],
              [x2, y2, 16],
              [x1, y1, 16],
            ])}
          />
        ))}
        <path
          className="top"
          d={k.face(gear.map(([x, y]): [number, number, number] => [x, y, 16]))}
        />
      </Tinted>
      <On plane="top" at={[centre, centre, 16]}>
        <circle r="60" fill="var(--surface)" stroke="var(--accent)" />
        {/* Turned to stand upright in the picture */}
        <g transform="rotate(-45)">
          <path
            d="M-24 34V-34H6A20 20 0 0 1 12 5L28 34H11L-3 8H-9V34zM-9 -20V-5H4A7.5 7.5 0 0 0 4 -20z"
            fill="var(--accent)"
            fillRule="evenodd"
          />
        </g>
      </On>
      <Scene
        k={k}
        items={movers.flatMap(({ x, y, hair }) => [
          ...person({ x, y, z: 16, facing: 'y', arms: ['up', 'up'], walking: true, hair }),
          block([x - 13, y - 9, 59], [26, 18, 15]),
        ])}
      />
    </>
  );
}

// ---- Flutter modules: the same puzzle piece going into two different phones ----
function PuzzleDrawing() {
  const size = 38;
  // A square with a tab on its right side and a socket in its front one
  const bump = (from: number, to: number) =>
    Array.from({ length: 13 }, (_, i) => ((from + ((to - from) * i) / 12) * Math.PI) / 180);
  const piece: Point[] = [
    [0, 0],
    [size, 0],
    ...bump(-140, 140).map((a): Point => [size + 6 + 8 * Math.cos(a), size / 2 + 8 * Math.sin(a)]),
    [size, size],
    ...bump(50, -230).map((a): Point => [size / 2 + 8 * Math.cos(a), size - 6 + 8 * Math.sin(a)]),
    [0, size],
  ];
  const phones = [
    { name: 'IOS', x: 0 },
    { name: 'ANDROID', x: 88 },
  ];
  const lift = 44;
  const place = (x: number, z: number) =>
    k.face(piece.map(([px, py]): [number, number, number] => [x + 13 + px, 26 + py, z]));

  return (
    <>
      {phones.map(({ name, x }) => {
        const faces = k.extrude(
          piece.map(([px, py]): Point => [x + 13 + px, 26 + py]),
          lift,
          11,
        );
        return (
          <g key={name}>
            <Scene
              k={k}
              items={[
                flatPhone(
                  { x, y: 0, w: 76, d: 124 },
                  <>
                    <rect x="28" y="9" width="20" height="4" rx="2" fill="var(--edge)" />
                    <PixelText x={38 - textWidth(name, 2.2) / 2} y={96} size={2.2}>
                      {name}
                    </PixelText>
                  </>,
                ),
              ]}
            />
            <path d={place(x, 7)} fill="var(--fill)" stroke="var(--edge)" />
            <path
              className="guide"
              d={
                line(k, [x + 13, 26 + size, lift], [x + 13, 26 + size, 7]) +
                line(k, [x + 13 + size, 26 + size, lift], [x + 13 + size, 26 + size, 7]) +
                line(k, [x + 13 + size, 26, lift], [x + 13 + size, 26, 7])
              }
            />
            <Tinted tint="accent">
              <path className="left" d={faces.left} />
              <path className="right" d={faces.right} />
              <path className="edges" d={faces.edges} />
              <path className="top" d={faces.top} />
            </Tinted>
          </g>
        );
      })}
    </>
  );
}

// ---- Lighter: the trading app on a scale ----
function ScaleDrawing() {
  const candles = [
    [26, 34, 16],
    [42, 26, 18],
    [58, 32, 12],
    [74, 18, 22],
    [90, 12, 22],
  ];
  return (
    <Scene
      k={k}
      items={[
        {
          ...block([0, 0, 0], [140, 104, 36]),
          detail: () => (
            <On at={[0, 104, 36]}>
              <rect
                x="30"
                y="6"
                width="80"
                height="24"
                rx="3"
                fill="var(--surface)"
                stroke="var(--edge)"
              />
              <PixelText x={70 - textWidth('-33%', 3.2) / 2} y={10} size={3.2} fill="var(--accent)">
                -33%
              </PixelText>
            </On>
          ),
        },
        block([4, 4, 36], [132, 96, 5]),
        block([62, 44, 41], [16, 16, 8]),
        {
          ...flatPhone(
            { x: 12, y: 20, z: 49, w: 116, d: 64 },
            <g className="shared">
              {candles.map(([x, y, h]) => (
                <g key={x}>
                  <path
                    d={`M${x} ${y - 5}v${h + 10}`}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                  />
                  <rect x={x - 5} y={y} width="10" height={h} fill="var(--mark)" />
                </g>
              ))}
            </g>,
          ),
        },
      ]}
    />
  );
}

// ---- Rebuilding: a crane lowers a new block into the app ----
function CraneDrawing() {
  const tower = { x: 0, y: 0, w: 14, h: 118 };
  const hook = { x: 92, y: 7 };
  const tile = { w: 40, d: 40 };
  const zigzag = (count: number, length: number, width: number) =>
    Array.from({ length: count }, (_, i) => {
      const [from, to] = [(i * length) / count, ((i + 1) * length) / count];
      return i % 2 ? [width, from, 0, to] : [0, from, width, to];
    });
  return (
    <>
      <Scene
        k={k}
        items={[
          block([-12, -12, -8], [38, 38, 8]),
          {
            ...block([tower.x, tower.y, 0], [tower.w, 14, tower.h]),
            detail: () => (
              <On at={[tower.x, 14, tower.h]}>
                <path
                  d={zigzag(7, tower.h, tower.w)
                    .map(([x1, y1, x2, y2]) => `M${x1} ${y1}L${x2} ${y2}`)
                    .join('')}
                  className="edges"
                />
              </On>
            ),
          },
        ]}
      />
      <Scene
        k={k}
        items={[
          flatPhone(
            { x: 26, y: 22, w: 124, d: 78 },
            <>
              <rect x="14" y="11" width="28" height="24" rx="3" className="ui" />
              <rect x="14" y="43" width="28" height="24" rx="3" className="ui" />
              <rect x="94" y="11" width="18" height="56" rx="3" className="ui" />
              <rect
                x="48"
                y="19"
                width="40"
                height="40"
                rx="2"
                className="well"
                strokeDasharray="3 3"
              />
            </>,
          ),
        ]}
      />
      {/* The load hangs from a trolley that stands out towards the viewer */}
      <path
        className="edges"
        strokeWidth="1.4"
        d={
          line(k, [hook.x + 2, 61, tower.h - 4], [hook.x + 2, 61, 72]) +
          [
            [74, 41],
            [114, 41],
            [74, 81],
            [114, 81],
          ]
            .map(([x, y]) => line(k, [hook.x + 2, 61, 72], [x, y, 50]))
            .join('')
        }
      />
      <Scene
        k={k}
        items={[
          {
            ...block([74, 41, 32], [tile.w, tile.d, 18], 'accent'),
            detail: () => (
              <On plane="top" at={[74, 41, 50]}>
                <path
                  d="M23 5L10 22h9L16 35L30 17h-9z"
                  fill="var(--surface)"
                  stroke="var(--accent)"
                  strokeWidth="0.8"
                />
              </On>
            ),
          },
          block([-10, 54, tower.h - 4], [140, 14, 12]),
        ]}
      />
    </>
  );
}

// ---- Code push: one app icon being updated, the others left alone ----
function OneIconDrawing() {
  const icons = [0, 1, 2, 3, 4, 5].map((i) => ({
    i,
    x: 12 + (i % 2) * 42,
    y: 20 + Math.floor(i / 2) * 42,
  }));
  const art = [
    <path key="0" d="M8 10h18v12h-9l-5 5v-5h-4z" className="edges" />,
    <path key="1" d="M12 9l14 8l-14 8z" className="edges" />,
    null,
    <path key="3" d="M8 25v-7h4v7zM15 25v-12h4v12zM22 25v-17h4v17z" className="edges" />,
    <path key="4" d="M17 26L8 17q-3 -8 4 -8q4 0 5 4q1 -4 5 -4q7 0 4 8z" className="edges" />,
    <path key="5" d="M9 9h16v17h-16zM13 14h8M13 18h8M13 22h5" className="edges" />,
  ];
  const updated = icons[2];
  const lift = 42;
  const faces = k.slab({ x: updated.x, y: updated.y, z: lift, w: 34, d: 34, h: 10, r: 7 });
  return (
    <>
      <Scene
        k={k}
        items={[
          flatPhone(
            { x: 0, y: 0, w: 100, d: 156 },
            <>
              <rect x="38" y="9" width="24" height="4" rx="2" fill="var(--edge)" />
              {icons.map(({ i, x, y }) => (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <rect
                    width="34"
                    height="34"
                    rx="7"
                    fill={i === 2 ? 'var(--etch)' : 'var(--left)'}
                    stroke="var(--edge)"
                  />
                  {art[i]}
                </g>
              ))}
            </>,
          ),
        ]}
      />
      <path
        className="guide"
        d={[
          [1, 33],
          [33, 33],
          [33, 1],
        ]
          .map(([dx, dy]) =>
            line(k, [updated.x + dx, updated.y + dy, lift], [updated.x + dx, updated.y + dy, 7]),
          )
          .join('')}
      />
      <Tinted tint="accent">
        <path className="left" d={faces.left} />
        <path className="right" d={faces.right} />
        <path className="edges" d={faces.edges} />
        <path className="top" d={faces.top} />
      </Tinted>
      {/* The sign for an update: an arrow that goes round */}
      <On plane="top" at={[updated.x + 17, updated.y + 17, lift + 10]}>
        <path d="M9 -5A10 10 0 1 0 10 3" fill="none" stroke="var(--accent)" strokeWidth="2.2" />
        <path d="M13 -9V0H4z" fill="var(--accent)" />
      </On>
    </>
  );
}

// ---- Figma to code: a design on one side, its code on the other ----
function DesignToCodeDrawing() {
  const arrow: Point[] = [
    [60, 30],
    [104, 30],
    [104, 20],
    [130, 39],
    [104, 58],
    [104, 48],
    [60, 48],
  ];
  const faces = k.extrude(arrow, 0, 7);
  return (
    <>
      <Scene
        k={k}
        items={[
          windowPane(
            { x: 0, y: 0, w: 92, h: 96 },
            <>
              {/* A button being drawn, with the handles and the pointer of a design tool */}
              <circle cx="26" cy="20" r="9" className="ui" />
              <rect x="42" y="12" width="34" height="6" rx="3" className="ui" />
              <rect x="42" y="22" width="22" height="6" rx="3" className="ui" />
              <rect x="16" y="42" width="60" height="22" rx="6" className="lit" />
              <path d="M12 38h68v30h-68z" className="edges" />
              {[
                [12, 38],
                [80, 38],
                [12, 68],
                [80, 68],
              ].map(([x, y]) => (
                <rect key={`${x}-${y}`} x={x - 3} y={y - 3} width="6" height="6" className="top" />
              ))}
              <path
                d="M60 52l5 23l5 -8l9 -2z"
                fill="var(--note)"
                stroke="var(--surface)"
                strokeWidth="0.8"
              />
            </>,
          ),
          windowPane(
            { x: 106, y: 0, w: 92, h: 96 },
            <>
              <path
                d="M30 14l-13 13l13 13M62 14l13 13l-13 13"
                fill="none"
                stroke="var(--note)"
                strokeWidth="3"
              />
              <path d="M51 11L41 43" fill="none" stroke="var(--accent)" strokeWidth="3" />
              <Code
                x={14}
                y={53}
                gap={10}
                lines={[
                  [
                    [0, 18, true],
                    [23, 36],
                  ],
                  [
                    [8, 28],
                    [41, 20, true],
                  ],
                  [[0, 30]],
                ]}
              />
            </>,
          ),
        ]}
      />
      <Tinted tint="accent">
        <path className="left" d={faces.left} />
        <path className="right" d={faces.right} />
        <path className="edges" d={faces.edges} />
        <path className="top" d={faces.top} />
      </Tinted>
    </>
  );
}

// ---- Vending machines: drinks behind glass, and an update arriving on every screen ----
function VendingDrawing() {
  const machine = { w: 58, d: 40, h: 112 };
  return (
    <Scene
      k={k}
      items={[0, 72, 144].map((x) => ({
        ...block([x, 0, 0], [machine.w, machine.d, machine.h]),
        detail: () => (
          <On at={[x, machine.d, machine.h]}>
            <g className="shared">
              <path d="M0 0h58v28h-58z" fill="var(--left)" stroke="var(--edge)" />
            </g>
            <path
              d="M29 5v13M22 12l7 7l7 -7M19 23h20"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2.5"
            />
            <rect x="5" y="33" width="36" height="54" rx="1" className="top" />
            {[0, 1, 2].map((row) => (
              <g key={row}>
                {[0, 1, 2].map((column) => (
                  <g key={column} transform={`translate(${9 + column * 10.5} ${36 + row * 18})`}>
                    <rect x="1.5" width="4" height="4" fill="var(--edge)" />
                    <rect
                      y="3"
                      width="7"
                      height="11"
                      rx="1.5"
                      fill={(row + column) % 2 ? 'var(--etch)' : 'var(--mark)'}
                    />
                  </g>
                ))}
                <path d={`M5 ${51 + row * 18}h36`} className="edges" />
              </g>
            ))}
            {/* The keypad and the coin slot */}
            {[0, 1, 2].flatMap((row) =>
              [0, 1].map((column) => (
                <rect
                  key={`${row}-${column}`}
                  x={45 + column * 5}
                  y={37 + row * 5.5}
                  width="3.5"
                  height="3.5"
                  fill="var(--edge)"
                />
              )),
            )}
            <rect x="46" y="62" width="6" height="2.5" fill="var(--edge)" />
            <rect x="8" y="93" width="30" height="12" rx="1" className="ui" />
          </On>
        ),
      }))}
    />
  );
}

// ---- Universal frontend: the same card on a website and in an app ----
function SameCardDrawing() {
  const card = (x: number, y: number, w: number) => (
    <g className="shared" transform={`translate(${x} ${y})`}>
      <rect width={w} height="34" rx="4" fill="var(--left)" stroke="var(--edge)" />
      <circle cx="14" cy="17" r="7.5" fill="var(--surface)" stroke="var(--accent)" />
      <rect x="27" y="10" width={w - 34} height="5" rx="2.5" fill="var(--accent)" />
      <rect x="27" y="20" width={(w - 34) * 0.6} height="5" rx="2.5" fill="var(--accent)" />
    </g>
  );
  return (
    <Scene
      k={k}
      items={[
        windowPane(
          { x: 0, y: 0, w: 136, h: 108 },
          <>
            <Code x={10} y={10} gap={11} lines={[[[0, 22]], [[0, 16]], [[0, 20]], [[0, 14]]]} />
            {card(42, 10, 84)}
            <rect x="42" y="52" width="39" height="34" rx="3" className="ui" />
            <rect x="87" y="52" width="39" height="34" rx="3" className="ui" />
          </>,
        ),
        {
          ...block([150, 8, 0], [62, 7, 112]),
          detail: () => (
            <On at={[150, 15, 112]}>
              <rect x="4" y="4" width="54" height="104" rx="5" className="top" />
              <rect x="22" y="8" width="18" height="3.5" rx="1.7" fill="var(--edge)" />
              {card(8, 18, 46)}
              <rect x="8" y="58" width="46" height="18" rx="3" className="ui" />
              <rect x="8" y="81" width="46" height="18" rx="3" className="ui" />
            </On>
          ),
        },
      ]}
    />
  );
}

/** By slug, for posts and case studies. */
const DRAWINGS: Record<string, () => ReactNode> = {
  // A candlestick chart, and money under a lock
  'pintu-futures': FEATURED_DRAWINGS['pintu-futures'],
  'personal-pock': FEATURED_DRAWINGS['personal-pock'],
  'bahaso-flutter-modules': PuzzleDrawing,
  'personal-plastic-batik': BATIK_FIGURES.PlasticToBatikFigure,
  'pintu-lighter-app': ScaleDrawing,
  'recharge-flutter-migration': CraneDrawing,
  'recharge-vending-sdk': VendingDrawing,
  'ruangguru-code-push': OneIconDrawing,
  'ruangguru-figma-codegen': DesignToCodeDrawing,
  'ruangguru-universal-frontend': SameCardDrawing,

  'ai-terms-for-beginners': AiBooksDrawing,
  'built-ariva-in-a-weekend': WeekendDrawing,
  'duolingo-handbook-lessons': StepsDrawing,
  'engineers-should-own-testing-e2e': BugDrawing,
  'fast-linting-for-coding-agents': FastLintDrawing,
  'images-slowing-your-site': SlowImageDrawing,
  'keep-crypto-apps-fast-real-time': MeltingPhoneDrawing,
  'product-engineer-vs-platform-engineer': SignpostDrawing,
  'why-everyone-is-moving-to-rust': RustDrawing,
};

/** The drawing for a post or case study, or the one of the home page when it has none yet. */
export const getDrawing = (slug: string) => DRAWINGS[slug] ?? HomeDrawing;
