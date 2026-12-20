import { line } from '@/components/blog/post-illustration';
import { block, floor, type Item, person, post, Scene } from '@/components/blog/story-illustration';
import { Figure, Name, Phone, Plate } from '@/components/blog/universal-illustration';

// Figures for the post on product and platform engineers: the blue part is the one that role is
// looking after.

type PhoneItemProps = { x: number; y: number; z: number; w: number; d: number; lit?: boolean };

/** A phone lying flat, with a reminder at the top of its screen. */
const phone = ({ x, y, z, w, d, lit }: PhoneItemProps): Item => ({
  box: { x, y, z, w, d, h: 7 },
  draw: (k) => {
    const card = { x: x + 4, y: y + 12, w: w - 8, d: d * 0.26 };
    const row = (at: number) => k.outline(x + 5, y + d * at, w - 10, d * 0.1, 1.5, z + 4);
    return (
      <>
        <Phone k={k} x={x} y={y} z={z} w={w} d={d} />
        <g className={lit ? 'shared' : undefined}>
          <Plate k={k} {...card} z={z + 4} h={3} r={2} />
          <path
            className={lit ? 'mark' : 'ui'}
            d={k.outline(card.x + 3, card.y + card.d / 2 - 1.5, card.w * 0.6, 3, 1.5, z + 7)}
          />
        </g>
        <path className="ui" d={row(0.66) + row(0.82)} />
      </>
    );
  },
});

// ---- The same request, seen by each role ----
function TwoReadingsFigure() {
  const size = { w: 88, d: 88 };
  const apart = 104;
  const base = 10;
  const platform = apart;
  const grid = [0, 1].flatMap((row) => [0, 1, 2].map((column) => ({ row, column })));

  return (
    <Figure
      label="On the left, one person looks at one phone with a blue reminder on it. On the right, six phones with grey reminders all rest on the same blue base"
      caption="Product looks at this reminder. Platform looks at what every reminder stands on"
      bounds={[
        { x: 0, y: apart, z: -22, ...size, h: 62 },
        { x: platform, y: 0, z: -22, ...size, h: 40 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              block([0, apart, -3], [size.w, size.d, 3]),
              ...person({ x: 18, y: apart + 42, facing: 'x', arms: ['out', 'down'] }),
              phone({ x: 42, y: apart + 10, z: 0, w: 38, d: 68, lit: true }),
            ]}
          />
          <Scene
            k={k}
            items={[
              block([platform, 0, -3], [size.w, size.d, base], 'accent'),
              ...grid.map(({ row, column }) =>
                phone({
                  x: platform + 6 + column * 27,
                  y: 6 + row * 40,
                  z: base - 3,
                  w: 22,
                  d: 36,
                }),
              ),
            ]}
          />
          <Name k={k} x={size.w} y={apart + size.d}>
            Product
          </Name>
          <Name k={k} x={platform + size.w} y={size.d}>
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
            ...houses.map(({ x, w, h }): Item => {
              const door = x + w / 2;
              return {
                ...block([x, 6, 0], [w, 24, h]),
                detail: (scene) => (
                  <path
                    className="ui"
                    d={scene.face([
                      [door - 4, 30, 0],
                      [door + 4, 30, 0],
                      [door + 4, 30, 13],
                      [door - 4, 30, 13],
                    ])}
                  />
                ),
              };
            }),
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
    { x: 4, y: 4, base: 12, h: 18 },
    { x: 60, y: 4, base: 5, h: 26 },
    { x: 32, y: 32, base: 16, h: 14 },
    { x: 4, y: 60, base: 7, h: 22 },
    { x: 60, y: 60, base: 10, h: 12 },
  ];

  return (
    <Figure
      label="On the left, five small buildings, each on its own blue base of a different height. On the right, one wide blue base with nothing on it"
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
                block([x + 4, apart + y + 4, base], [20, 20, h]),
              ]),
            ]}
          />
          <Scene k={k} items={[block([apart, 0, -3], [size.w, size.d, 17], 'accent')]} />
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
