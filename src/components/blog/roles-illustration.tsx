import { Bar, FaceText, house, On, standingPhone } from '@/components/blog/objects';
import { line } from '@/components/blog/post-illustration';
import { block, floor, person, post, Scene } from '@/components/blog/story-illustration';
import { Figure, Name } from '@/components/blog/universal-illustration';

// Figures for the post on product and platform engineers: the blue part is the one that role is
// looking after.

// ---- The same request, seen by each role ----
function TwoReadingsFigure() {
  const base = { x: 112, y: 0, w: 112, d: 44, h: 20 };
  const left = { x: 0, y: 70, w: 84, d: 44 };
  const bell = 'M-5 4c2 -2 1 -9 5 -9s3 7 5 9zM-1.5 5.5h3';
  /** The reminder: a bell and a line of text. */
  const reminder = (w: number, y: number, lit: boolean) => (
    <g className={lit ? 'shared' : undefined} transform={`translate(0 ${y})`}>
      <path className={lit ? 'top' : 'well'} d={`M4.5 0h${w - 9}v16h${9 - w}z`} />
      <path className={lit ? 'bright' : 'edges'} d={bell} transform="translate(12 8)" />
      <Bar className={lit ? 'mark' : 'ui'} x={20} y={6.5} w={w - 28} h={3} />
    </g>
  );

  return (
    <Figure
      label="On the left, one person looks at one phone with a blue reminder on it. On the right, three phones each show a reminder, and all of them stand on the same blue base, marked Reminders"
      caption="Product looks at this reminder. Platform looks at what every reminder stands on"
      bounds={[
        { ...left, z: -20, h: 94 },
        { ...base, z: -20, h: 22 + 62 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              block([base.x, base.y, 0], [base.w, base.d, base.h], 'accent'),
              ...[0, 1, 2].map((i) =>
                standingPhone([base.x + 5 + i * 35, 14, base.h], [32, 54], () => (
                  <>
                    {reminder(32, 10, false)}
                    <Bar x={6} y={32} w={20} />
                    <Bar x={6} y={40} w={14} />
                  </>
                )),
              ),
            ]}
          />
          <On k={k} at={[base.x, base.y + base.d, base.h]}>
            <FaceText x={base.w / 2} y={base.h / 2} size={11}>
              Reminders
            </FaceText>
          </On>
          <Scene
            k={k}
            items={[
              block([left.x, left.y, -3], [left.w, left.d, 3]),
              standingPhone([34, left.y + 10, 0], [42, 70], () => (
                <>
                  {reminder(42, 12, true)}
                  <Bar x={7} y={36} w={26} />
                  <Bar x={7} y={44} w={18} />
                  <Bar x={7} y={54} w={28} h={8} />
                </>
              )),
              ...person({ x: 18, y: left.y + 26, facing: 'x', arms: ['out', 'down'] }),
            ]}
          />
          <Name k={k} x={left.w} y={left.y + left.d}>
            Product
          </Name>
          <Name k={k} x={base.x + base.w} y={base.y + base.d}>
            Platform
          </Name>
        </>
      )}
    </Figure>
  );
}

// ---- A bet: a narrow plank that someone can already cross ----
function ProductBetFigure() {
  const cliff = { d: 56, h: 26 };
  const [gapStart, gapEnd] = [58, 118];
  const end = 176;
  const plank = { y: 20, d: 16 };
  const deck = cliff.h + 3;

  return (
    <Figure
      label="Two blocks of ground with a gap between them. A person walks over the gap on a narrow blue plank, towards a flag. Another person stays behind and watches"
      caption="A plank people can cross today beats a bridge they are waiting for"
      bounds={[{ x: 0, y: 0, z: 0, w: end, d: cliff.d, h: 70 }]}
    >
      {(k) => (
        <Scene
          k={k}
          items={[
            block([0, 0, 0], [gapStart, cliff.d, cliff.h]),
            block([gapEnd, 0, 0], [end - gapEnd, cliff.d, cliff.h]),
            block([gapStart - 8, plank.y, cliff.h], [gapEnd - gapStart + 16, plank.d, 3], 'accent'),
            ...person({ x: 18, y: 28, z: cliff.h, facing: 'x', hair: 'curly' }),
            ...person({ x: 86, y: 28, z: deck, facing: 'x', walking: true, hair: 'long' }),
            post([152, 28, cliff.h], 1.5, 40),
            block([153.5, 27, cliff.h + 26], [18, 2, 12]),
          ]}
        />
      )}
    </Figure>
  );
}

// ---- A road: nobody came to see it, and everyone is on it ----
function PlatformRoadFigure() {
  const ground = { w: 190, d: 78 };
  const road = { y: 40, d: 28, h: 3 };
  const middle = road.y + road.d / 2;
  const houses = [
    { x: 12, w: 30, h: 30 },
    { x: 78, w: 38, h: 48 },
    { x: 148, w: 28, h: 22 },
  ];

  return (
    <Figure
      label="A blue road runs past three buildings of different heights. Three people walk along it, each on the way to somewhere else"
      caption="Nobody came to see the road. It is how they get where they are going"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        ...houses.map(({ x, w, h }) => ({ x, y: 6, z: 0, w, d: 24, h })),
      ]}
    >
      {(k) => (
        <Scene
          k={k}
          items={[
            floor(ground.w, ground.d),
            ...houses.map(({ x, w, h }) => house([x, 6, 0], [w, 24, h])),
            {
              ...block([0, road.y, 0], [ground.w, road.d, road.h], 'accent'),
              detail: (scene) => (
                <g className="shared">
                  {Array.from({ length: 8 }, (_, i) => (
                    <path
                      key={i}
                      className="bright"
                      d={line(scene, [8 + i * 24, middle, road.h], [18 + i * 24, middle, road.h])}
                    />
                  ))}
                </g>
              ),
            },
            ...person({ x: 34, y: middle, z: road.h, facing: 'x', walking: true }),
            ...person({ x: 98, y: middle, z: road.h, facing: 'x', walking: true, hair: 'long' }),
            ...person({ x: 152, y: middle, z: road.h, facing: 'x', walking: true, hair: 'curly' }),
          ]}
        />
      )}
    </Figure>
  );
}

// ---- What each way of thinking builds when it is left alone ----
function AloneFigure() {
  const size = { w: 92, d: 92 };
  const apart = 108;
  // Five small buildings, each with a base of its own
  const copies = [
    { x: 4, y: 4, base: 12, h: 24 },
    { x: 60, y: 4, base: 5, h: 26 },
    { x: 32, y: 32, base: 16, h: 22 },
    { x: 4, y: 60, base: 7, h: 22 },
    { x: 60, y: 60, base: 10, h: 20 },
  ];

  return (
    <Figure
      label="On the left, five small buildings, each on its own blue foundation of a different height. On the right, one wide blue foundation with only the dashed outlines of where buildings would go"
      caption="Five foundations for five features, or one foundation and no features"
      bounds={[
        { x: 0, y: apart, z: -22, ...size, h: 52 },
        { x: apart, y: 0, z: -22, ...size, h: 36 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              block([0, apart, -3], [size.w, size.d, 3]),
              ...copies.flatMap(({ x, y, base, h }) => [
                block([x, apart + y, 0], [28, 28, base], 'accent'),
                house([x + 3, apart + y + 3, base], [22, 22, h]),
              ]),
            ]}
          />
          <Scene k={k} items={[block([apart, 0, -3], [size.w, size.d, 17], 'accent')]} />
          {/* Where the buildings would go */}
          <g className="shared">
            {[6, 52].flatMap((x) =>
              [6, 52].map((y) => (
                <path key={`${x}-${y}`} className="guide" d={k.quad(apart + x, y, 34, 34, 14)} />
              )),
            )}
          </g>
          <Name k={k} x={size.w} y={apart + size.d}>
            Only product
          </Name>
          <Name k={k} x={apart + size.w} y={size.d}>
            Only platform
          </Name>
        </>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const ROLES_FIGURES = {
  TwoReadingsFigure,
  ProductBetFigure,
  PlatformRoadFigure,
  AloneFigure,
};
