import { type Projection, Solid } from '@/components/blog/post-illustration';
import {
  block,
  crate,
  floor,
  type Item,
  person,
  type PersonProps,
  post,
  Scene,
  Tinted,
} from '@/components/blog/story-illustration';
import { Figure, Phone, Plate } from '@/components/blog/universal-illustration';

// Figures for the plastic waste case study: the isometric style of the others, with the dyes of
// Javanese cloth for what the story is about. They follow one person, a bottle and a flower. The
// pattern is kawung, four petals around a point.

const INDIGO = '#34539a';
const CREAM = '#f4e7c9';
const SOGA = '#b5692f'; // The brown of batik, from tree bark
const PLASTIC = '#8fc3d6';
const LEAF = '#6f9f6b';

const OUTLINE = 'stroke-neutral-400 dark:stroke-neutral-600';

const hero = (props: Omit<PersonProps, 'colors' | 'hair'>) =>
  person({
    ...props,
    hair: 'curly',
    colors: { shirt: INDIGO, hair: '#3a2c28', skin: '#b97a4e', legs: SOGA },
  });

const CELL = 44;

/** One repeat of kawung. Before it is printed, only its outline shows. */
function Kawung({ x, y, printed }: { x: number; y: number; printed: boolean }) {
  return (
    <g transform={`translate(${x + CELL / 2} ${y + CELL / 2})`}>
      {printed && (
        <rect x={-CELL / 2} y={-CELL / 2} width={CELL + 0.5} height={CELL + 0.5} fill={INDIGO} />
      )}
      {[45, 135, 225, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <ellipse
            cx="15.5"
            rx="12.5"
            ry="7.5"
            fill={printed ? CREAM : 'none'}
            className={printed ? undefined : OUTLINE}
            strokeDasharray={printed ? undefined : '2 3'}
          />
          {printed && (
            <>
              <circle cx="11.5" r="1.8" fill={SOGA} />
              <circle cx="19" r="1.8" fill={SOGA} />
            </>
          )}
        </g>
      ))}
      {printed && (
        <path
          d="M0 -20.500l3 3l-3 3l-3-3zM0 14.500l3 3l-3 3l-3-3zM-17.5-3l3 3l-3 3l-3-3zM17.5-3l3 3l-3 3l-3-3z"
          fill={SOGA}
        />
      )}
    </g>
  );
}

const PETALS = [0, 60, 120, 180, 240, 300];
const petal = 'M0 -8C-19 -22 -17 -50 0 -62C17 -50 19 -22 0 -8Z';

/** The flower as it grows. */
const Flower = () => (
  <>
    {PETALS.map((angle) => (
      <path key={angle} d={petal} transform={`rotate(${angle})`} fill="#e0685a" />
    ))}
    <circle r="13" fill="#f0bd4f" />
  </>
);

/** The same flower as batik. */
const FlowerMotif = () => (
  <>
    {PETALS.map((angle) => (
      <g key={angle} transform={`rotate(${angle})`}>
        <path d={petal} fill={CREAM} />
        <path
          d="M0 -18V-50M-6 -24V-42M6 -24V-42"
          stroke={SOGA}
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Dots between the petals */}
        <g transform="rotate(30)" fill={CREAM}>
          <circle cy="-36" r="2.6" />
          <circle cy="-47" r="2.6" />
          <circle cy="-58" r="2.6" />
        </g>
      </g>
    ))}
    <circle r="12" fill={SOGA} />
    {PETALS.map((angle) => (
      <circle key={angle} cy="-6.5" r="1.8" fill={CREAM} transform={`rotate(${angle})`} />
    ))}
    <circle r="1.8" fill={CREAM} />
  </>
);

type Spot = { x: number; y: number; z: number };

/** A plastic bottle, 16 tall at scale 1. */
function Bottle({ k, x, y, z, scale = 1 }: Spot & { k: Projection; scale?: number }) {
  const parts: [radius: number, from: number, h: number, tint: string][] = [
    [3, 0, 4, PLASTIC],
    [3, 4, 3, INDIGO],
    [3, 7, 3, PLASTIC],
    [2, 10, 2, PLASTIC],
    [1.1, 12, 2, PLASTIC],
    [1.5, 14, 2, SOGA],
  ];
  return parts.map(([radius, from, h, tint]) => (
    <Tinted key={from} tint={tint}>
      <Solid
        faces={k.cylinder({ x, y, z: z + from * scale, radius: radius * scale, h: h * scale })}
      />
    </Tinted>
  ));
}

const bottle = ({ scale = 1, ...at }: Spot & { scale?: number }): Item => ({
  box: {
    x: at.x - 3 * scale,
    y: at.y - 3 * scale,
    z: at.z,
    w: 6 * scale,
    d: 6 * scale,
    h: 16 * scale,
  },
  draw: (k) => <Bottle k={k} {...at} scale={scale} />,
});

/** A folded cloth, with dots along the edge that shows. */
const folded = ([x, y, z]: [number, number, number], tint: string, dots: string): Item => ({
  ...block([x, y, z], [17, 10, 4], tint),
  detail: (k) => (
    <path
      d={[3, 6.7, 10.4, 14.1].map((dx) => k.ring('y', [x + dx, y + 10, z + 2], 0.9)).join('')}
      fill={dots}
    />
  ),
});

// ---- What we throw away, and what we keep ----
function ThrowAndKeepFigure() {
  const ground = { w: 168, d: 44 };
  const bin = { x: 70, y: 12, z: 0, w: 22, d: 22, h: 20 };
  const shelf = { x: 116, y: 10, w: 44, d: 14, h: 58 };
  const arc = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const t = i / 6;
    return { i, x: 34 + t * 42, z: 36 + 4 * 22 * t * (1 - t) - t * 2 };
  });
  const flying = arc[3];

  return (
    <Figure
      label="Someone throws an empty plastic bottle towards a bin that is already full of bottles. Beyond the bin is a wooden cupboard, with folded batik kept on its shelves"
      caption="One we can't wait to throw away. One we keep for years."
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: flying.x, y: 22, z: 0, w: 4, d: 4, h: 74 },
      ]}
    >
      {(k) => {
        const [fx, fy] = k.iso(flying.x, 22, flying.z);
        return (
          <>
            <Scene
              k={k}
              items={[
                floor(ground.w, ground.d),
                ...hero({ x: 24, y: 22, facing: 'x', arms: ['up', 'out'] }),
                crate(bin, undefined, (scene) =>
                  [
                    { x: 76, y: 18, z: 9 },
                    { x: 85, y: 18, z: 11 },
                    { x: 76, y: 27, z: 11 },
                    { x: 85, y: 27, z: 8 },
                  ].map((at) => <Bottle key={`${at.x}-${at.y}`} k={scene} {...at} />),
                ),
                bottle({ x: 98, y: 37, z: 0 }),
                // The cupboard: a back, two sides, and boards
                block([shelf.x, shelf.y, 0], [shelf.w, 1.5, shelf.h], SOGA),
                ...[shelf.x, shelf.x + shelf.w - 2].map((x) =>
                  block([x, shelf.y + 1.5, 0], [2, shelf.d - 1.5, shelf.h], SOGA),
                ),
                ...[0, 19, 38].map((z) =>
                  block([shelf.x + 2, shelf.y + 1.5, z], [shelf.w - 4, shelf.d - 1.5, 2], SOGA),
                ),
                block([shelf.x - 1, shelf.y, shelf.h], [shelf.w + 2, shelf.d + 1, 3], SOGA),
                folded([120, 13, 2], INDIGO, CREAM),
                folded([120, 13, 6], CREAM, SOGA),
                folded([139, 13, 2], CREAM, INDIGO),
                folded([139, 13, 21], INDIGO, CREAM),
                folded([139, 13, 25], SOGA, CREAM),
                folded([120, 13, 21], CREAM, SOGA),
                folded([120, 13, 40], INDIGO, CREAM),
                folded([120, 13, 44], CREAM, INDIGO),
                folded([120, 13, 48], SOGA, CREAM),
              ]}
            />
            {arc
              .filter(({ i }) => i !== 3)
              .map(({ i, x, z }) => {
                const [cx, cy] = k.iso(x, 22, z);
                return <circle key={i} cx={cx} cy={cy} r="2" fill={SOGA} />;
              })}
            <g className="story" transform={`rotate(64 ${fx} ${fy})`}>
              <Bottle k={k} x={flying.x} y={22} z={flying.z - 8} />
            </g>
          </>
        );
      }}
    </Figure>
  );
}

// ---- Plastic goes in, batik comes out ----
function PlasticToBatikFigure() {
  const [columns, rows, cell] = [6, 5, 18];
  const bed = { x: 0, y: 0, w: columns * cell, d: rows * cell };
  // Printed from the front, so that the head never covers finished work
  const isPrinted = (column: number, row: number) => row > 2 || (row === 2 && column < 3);
  const tip = { x: 3 * cell, y: 2.5 * cell };

  return (
    <Figure
      label="A large plastic bottle feeds a brown strand to a printer. The printer is halfway through a batik panel: the front is printed in indigo, cream and brown, and the back is still a dashed outline. The person from before is watching"
      caption="Plastic waste, printed as batik. The pattern here is kawung, one of the classics."
      bounds={[
        { ...bed, z: 0, h: 6 },
        { x: -34, y: 62, z: 0, w: 20, d: 20, h: 58 },
        { x: 77, y: -16, z: 0, w: 10, d: 10, h: 43 },
        { x: -8, y: 40, z: 0, w: 124, d: 8, h: 52 },
      ]}
    >
      {(k) => {
        const [capX, capY] = k.iso(-24, 72, 40);
        const [headX, headY] = k.iso(tip.x, tip.y, 50);
        return (
          <>
            <Scene k={k} items={hero({ x: 82, y: -11, facing: 'y' })} />
            <Plate k={k} {...bed} z={0} h={6} r={0} />
            <g transform={`${k.onPlane('top', [0, 0, 6])} scale(${cell / CELL})`} strokeWidth="1.2">
              {Array.from({ length: rows }, (_, row) =>
                Array.from({ length: columns }, (__, column) => (
                  <Kawung
                    key={`${column}-${row}`}
                    x={column * CELL}
                    y={row * CELL}
                    printed={isPrinted(column, row)}
                  />
                )),
              )}
            </g>
            <Scene
              k={k}
              items={[
                bottle({ x: -24, y: 72, z: 0, scale: 2.5 }),
                // The frame, with the head hanging from it
                block([-8, tip.y - 3, 0], [6, 6, 40]),
                block([bed.w + 2, tip.y - 3, 0], [6, 6, 40]),
                block([-8, tip.y - 3, 40], [bed.w + 16, 6, 5]),
                block([tip.x - 7, tip.y + 3, 18], [14, 10, 30]),
                post([tip.x, tip.y + 8, 8], 2.5, 10, SOGA),
              ]}
            />
            <path
              d={`M${capX} ${capY}C${capX} ${capY - 70} ${headX} ${headY - 90} ${headX} ${headY + 8}`}
              fill="none"
              stroke={SOGA}
              strokeWidth="4"
            />
          </>
        );
      }}
    </Figure>
  );
}

// ---- Finding something worth printing ----
function TakePhotoFigure() {
  const ground = { w: 130, d: 44 };
  const bloom = { x: 98, y: 23, z: 46 };

  return (
    <Figure
      label="The same person holds up a phone to take a picture of a red flower as tall as they are"
      caption="It starts with something you like enough to take a picture of"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: 86, y: 20, z: 0, w: 20, d: 4, h: 62 },
        { x: 29, y: 17, z: 0, w: 10, d: 10, h: 43 },
      ]}
      width={420}
    >
      {(k) => (
        <g transform="translate(30 0)">
          <Scene
            k={k}
            items={[
              floor(ground.w, ground.d),
              ...hero({ x: 34, y: 22, facing: 'x', arms: ['out', 'out'] }),
              block([44, 16.5, 17], [1.5, 11, 19], '#4a4a52'),
              block([97, 21, 0], [2, 2, 46], LEAF),
              block([99, 20.5, 14], [12, 3, 2], LEAF),
              block([85, 20.5, 22], [12, 3, 2], LEAF),
            ]}
          />
          <path
            className="guide"
            d={
              k.seg(k.iso(46, 22, 34), k.iso(bloom.x - 12, 22, 56)) +
              k.seg(k.iso(46, 22, 19), k.iso(bloom.x - 14, 22, 36))
            }
          />
          <g transform={`${k.onPlane('left', [bloom.x, bloom.y, bloom.z])} scale(0.28)`}>
            <Flower />
          </g>
        </g>
      )}
    </Figure>
  );
}

// ---- A photo on the phone becomes the motif ----
function PhotoToBatikFigure() {
  const phone = { w: 50, d: 92 };
  const tile = { x: 92, y: 2, w: 88, d: 88 };

  return (
    <Figure
      label="A phone lying flat shows the photo of the flower. The same person stands between it and a batik tile, where the flower has become a pattern of lines and dots"
      caption="Upload a picture, and it becomes the pattern"
      bounds={[
        { x: 0, y: 0, z: 0, ...phone, h: 4 },
        { ...tile, z: 0, h: 6 },
        { x: 66, y: 14, z: 0, w: 10, d: 10, h: 43 },
      ]}
    >
      {(k) => (
        <>
          <Phone k={k} x={0} y={0} z={0} {...phone} />
          <g transform={k.onPlane('top', [6, 10, 4])}>
            <rect width="38" height="56" rx="2" fill={PLASTIC} />
            <path d="M0 48q9-5 19 0t19 0v6q0 2-2 2h-34q-2 0-2-2z" fill={LEAF} />
            <path d="M19 26v24" stroke="#4f7f55" strokeWidth="2" />
            <g transform="translate(19 24) scale(0.25)">
              <Flower />
            </g>
            <rect x="7" y="63" width="24" height="9" rx="4.5" fill={INDIGO} />
          </g>

          <Scene k={k} items={hero({ x: 71, y: 18, facing: 'y', arms: ['down', 'down'] })} />
          {[58, 66, 74].map((x) => (
            <path key={x} d={k.ring('z', [x, 46, 0], 1.6)} fill={SOGA} />
          ))}
          <path
            d={k.face([
              [80, 41, 0],
              [88, 46, 0],
              [80, 51, 0],
            ])}
            fill={SOGA}
          />

          <g className="story">
            <Tinted tint={INDIGO}>
              <Solid faces={k.slab({ ...tile, z: 0, h: 6 })} />
            </Tinted>
          </g>
          <g transform={k.onPlane('top', [tile.x, tile.y, 6])}>
            {/* A row of teeth along two sides, as at the ends of a sarong */}
            {Array.from({ length: 11 }, (_, i) => (
              <path key={i} d={`M${i * 8} 0h8l-4 9zM${i * 8} 88h8l-4-9z`} fill={SOGA} />
            ))}
            <g transform="translate(44 44) scale(0.5)">
              <FlowerMotif />
            </g>
          </g>
        </>
      )}
    </Figure>
  );
}

// ---- The bottle and the flower, together ----
function HoldItUpFigure() {
  const ground = { w: 136, d: 100 };
  const cell = 17;
  const cloth = { x: 34, y: 32, z: 4, w: 4 * cell, d: 1.5, h: 2 * cell };

  return (
    <Figure
      label="The same person stands on a small stage and holds up a batik panel, with the flower in the middle and kawung on both sides. A row of people is looking at it"
      caption="The same plastic, the same flower, and now something to keep"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: 64, y: 16, z: 0, w: 8, d: 8, h: 54 },
      ]}
    >
      {(k) => (
        <Scene
          k={k}
          items={[
            floor(ground.w, ground.d),
            block([28, 6, 0], [80, 25, 10]),
            ...hero({ x: 68, y: 20, z: 10, facing: 'y', arms: ['out', 'out'] }),
            {
              box: cloth,
              tint: INDIGO,
              detail: (scene) => (
                <g
                  transform={`${scene.onPlane('left', [cloth.x, cloth.y + cloth.d, cloth.z + cloth.h])} scale(${cell / CELL})`}
                >
                  {[0, 1].map((row) =>
                    [0, 3].map((column) => (
                      <Kawung key={`${column}-${row}`} x={column * CELL} y={row * CELL} printed />
                    )),
                  )}
                  <g transform={`translate(${2 * CELL} ${CELL}) scale(0.64)`}>
                    <FlowerMotif />
                  </g>
                </g>
              ),
            },
            ...person({ x: 24, y: 84, facing: '-y', hair: 'long' }),
            ...person({ x: 52, y: 84, facing: '-y' }),
            ...person({ x: 80, y: 84, facing: '-y', hair: 'curly' }),
            ...person({ x: 108, y: 84, facing: '-y', arms: ['up', 'down'] }),
          ]}
        />
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const BATIK_FIGURES = {
  ThrowAndKeepFigure,
  PlasticToBatikFigure,
  TakePhotoFigure,
  PhotoToBatikFigure,
  HoldItUpFigure,
};
