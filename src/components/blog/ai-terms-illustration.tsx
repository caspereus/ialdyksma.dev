import { Bar, On } from '@/components/blog/objects';
import { type Projection } from '@/components/blog/post-illustration';
import {
  block,
  floor,
  type Item,
  person,
  type PersonProps,
  Scene,
  sheet,
  type Tint,
} from '@/components/blog/story-illustration';
import { Figure, FlatText, Label, Plate } from '@/components/blog/universal-illustration';

// Figures for the beginner guide to AI terms. The person in the blue shirt is the new colleague at
// the bookshop, who stands for the model. The blue part is the idea that the section explains.

const colleague = (props: Omit<PersonProps, 'shirt' | 'hair'>) =>
  person({ ...props, hair: 'curly', shirt: 'accent' });

type AboveProps = { k: Projection; at: [number, number, number]; children: string };

/** Words centred above a point. */
function Above({ k, at, children }: AboveProps) {
  const [x, y] = k.iso(...at);
  return (
    <text x={x} y={y - 10} textAnchor="middle">
      {children}
    </text>
  );
}

// ---- Guessing the next word ----
function NextWordFigure() {
  const words = [
    { text: 'The', x: 0, w: 26 },
    { text: 'cat', x: 29, w: 24 },
    { text: 'sat', x: 56, w: 24 },
    { text: 'on', x: 83, w: 20 },
    { text: 'the', x: 106, w: 24 },
  ];
  // The tallest is at the back, so that it hides nothing
  const guesses = [
    { text: 'mat', y: -24, h: 40 },
    { text: 'sofa', y: 0, h: 20 },
    { text: 'moon', y: 24, h: 3 },
  ];

  return (
    <Figure
      label="Five tiles spell The cat sat on the. After them stand three blocks, one for each guess. Mat is the tallest and blue, sofa is half as tall, and moon is almost flat"
      caption="The taller the block, the more likely the word (an illustration, not real numbers)"
      bounds={[
        { x: 0, y: 0, z: 0, w: 130, d: 18, h: 4 },
        ...guesses.map(({ y, h }) => ({ x: 150, y, z: 0, w: 36, d: 18, h })),
      ]}
    >
      {(k) => (
        <>
          {words.map(({ text, x, w }) => (
            <g key={x}>
              <Plate k={k} x={x} y={0} z={0} w={w} d={18} r={3} />
              <FlatText k={k} x={x + 5} y={12} z={4}>
                {text}
              </FlatText>
            </g>
          ))}
          <Scene
            k={k}
            items={guesses.map(({ text, y, h }, i) => ({
              ...block([150, y, 0], [36, 18, h], i === 0 ? 'accent' : undefined),
              detail: (scene) => (
                <FlatText k={scene} x={156} y={y + 12} z={h}>
                  {text}
                </FlatText>
              ),
            }))}
          />
        </>
      )}
    </Figure>
  );
}

// ---- A desk with only so much room ----
function ContextWindowFigure() {
  const ground = { w: 112, d: 88 };
  const desk = { x: 20, y: 34, w: 72, d: 28, h: 18 };

  return (
    <Figure
      label="The colleague stands at a desk covered with four blue sheets of paper. Other sheets are on the floor around it, out of reach"
      caption="Only what fits on the desk can be used"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: 52, y: 18, z: 0, w: 1, d: 1, h: 46 },
      ]}
      width={340}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              floor(ground.w, ground.d),
              block([desk.x, desk.y, desk.h - 3], [desk.w, desk.d, 3]),
              block([desk.x + 1, desk.y + 1, 0], [3, desk.d - 2, desk.h - 3]),
              block([desk.x + desk.w - 4, desk.y + 1, 0], [3, desk.d - 2, desk.h - 3]),
              ...colleague({ x: 56, y: 22, facing: 'y', arms: ['out', 'out'] }),
              sheet({ x: 30, y: 48, z: desk.h, turn: 4, tint: 'accent' }),
              sheet({ x: 47, y: 49, z: desk.h, turn: -5, tint: 'accent' }),
              sheet({ x: 64, y: 48, z: desk.h, turn: 3, tint: 'accent' }),
              sheet({ x: 81, y: 49, z: desk.h, turn: -4, tint: 'accent' }),
              sheet({ x: 22, y: 76, turn: 22 }),
              sheet({ x: 50, y: 78, turn: -16, rows: 3 }),
              sheet({ x: 78, y: 76, turn: 30 }),
              sheet({ x: 103, y: 54, turn: -24, rows: 3 }),
            ]}
          />
          <Label
            at={k.iso(desk.x + desk.w, desk.y, desk.h)}
            to={322}
            name="On the desk"
            note="Can be used"
          />
          <Label at={k.iso(110, 54, 0)} to={322} name="On the floor" note="Out of sight" />
        </>
      )}
    </Figure>
  );
}

/** A book standing up, with a title on its cover. */
const book = (x: number, y: number, tint?: Tint): Item => ({
  ...block([x - 8, y - 2.5, 0], [16, 5, 22], tint),
  detail: (k) => (
    <On k={k} at={[x - 8, y + 2.5, 22]}>
      <g className={tint && 'shared'}>
        <path className="etch" d="M3 0v22" />
        <Bar className={tint ? 'mark' : 'ui'} x={5.5} y={4} w={8} h={2.5} />
        <Bar className={tint ? 'mark' : 'ui'} x={5.5} y={8.5} w={5} h={2.5} />
      </g>
    </On>
  ),
});

// ---- Close together means close in meaning ----
function MeaningMapFigure() {
  const ground = { w: 156, d: 108 };
  const question = { x: 46, y: 40 };
  const books = [
    { text: 'Baking', x: 72, y: 12, near: true },
    { text: 'Recipes', x: 82, y: 42, near: true },
    { text: 'Cakes', x: 22, y: 66, near: true },
    { text: 'Engines', x: 112, y: 78 },
    { text: 'Cars', x: 92, y: 98 },
  ];

  return (
    <Figure
      label="A map laid flat with a grid on it. A blue book, marked making bread, stands close to the books on baking, recipes and cakes, and is joined to them by lines. The books on engines and cars are far away on the other side"
      caption="Making bread lands next to baking, even though the words are different"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { ...question, z: 0, w: 1, d: 1, h: 46 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              {
                ...floor(ground.w, ground.d),
                detail: (scene) => (
                  <>
                    <path
                      className="etch"
                      strokeOpacity="0.45"
                      d={
                        [26, 52, 78, 104, 130]
                          .map((x) => scene.seg(scene.iso(x, 0, 0), scene.iso(x, ground.d, 0)))
                          .join('') +
                        [27, 54, 81]
                          .map((y) => scene.seg(scene.iso(0, y, 0), scene.iso(ground.w, y, 0)))
                          .join('')
                      }
                    />
                    <path
                      className="guide"
                      style={{ stroke: 'var(--accent)' }}
                      d={books
                        .filter(({ near }) => near)
                        .map(({ x, y }) =>
                          scene.seg(scene.iso(question.x, question.y, 0), scene.iso(x, y, 0)),
                        )
                        .join('')}
                    />
                  </>
                ),
              },
              ...books.map(({ x, y }) => book(x, y)),
              book(question.x, question.y, 'accent'),
            ]}
          />
          {books.map(({ text, x, y }) => (
            <FlatText key={text} k={k} x={x + 10} y={y + 3} z={0}>
              {text}
            </FlatText>
          ))}
          <Above k={k} at={[question.x - 8, question.y, 24]}>
            Making bread
          </Above>
        </>
      )}
    </Figure>
  );
}

// ---- Find the page, bring it, then answer ----
function RagFigure() {
  const ground = { w: 168, d: 46 };
  const cabinet = { x: 6, y: 10, w: 30, d: 22, h: 48 };
  const desk = { x: 112, y: 6, w: 46, d: 32, h: 18 };
  const front = cabinet.y + cabinet.d;

  return (
    <Figure
      label="Three steps from left to right. A filing cabinet with one drawer open, marked Find. The colleague carrying a blue page, marked Bring. A desk with the question on it, marked Answer"
      caption="Find the right page, bring it to the desk, then answer"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: cabinet.x, y: cabinet.y, z: 0, w: cabinet.w, d: cabinet.d, h: 66 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              floor(ground.w, ground.d),
              {
                box: { ...cabinet, z: 0 },
                detail: (scene) =>
                  [4, 18, 32].map((z) => (
                    <path
                      key={z}
                      className="etch"
                      d={
                        scene.face([
                          [cabinet.x + 3, front, z],
                          [cabinet.x + 27, front, z],
                          [cabinet.x + 27, front, z + 11],
                          [cabinet.x + 3, front, z + 11],
                        ]) +
                        scene.seg(
                          scene.iso(cabinet.x + 12, front, z + 7),
                          scene.iso(cabinet.x + 18, front, z + 7),
                        )
                      }
                    />
                  )),
              },
              // The open drawer, with the gap where the page was
              block([cabinet.x + 3, front, 18], [24, 10, 11]),
              {
                ...block([cabinet.x + 6, front + 2, 29], [18, 1.5, 3]),
              },
              ...colleague({ x: 68, y: 22, facing: 'x', arms: ['out', 'out'], walking: true }),
              block([71, 14, 24.5], [14, 16, 1], 'accent'),
              block([desk.x, desk.y, desk.h - 3], [desk.w, desk.d, 3]),
              block([desk.x + 1, desk.y + 1, 0], [3, desk.d - 2, desk.h - 3]),
              block([desk.x + desk.w - 4, desk.y + 1, 0], [3, desk.d - 2, desk.h - 3]),
              sheet({ x: 126, y: 22, z: desk.h, turn: 6 }),
              {
                ...block([138, 14, desk.h], [13, 16, 0.6]),
                draw: (scene) => (
                  <path className="guide" d={scene.outline(138, 14, 13, 16, 1, desk.h)} />
                ),
              },
            ]}
          />
          <Above k={k} at={[21, 21, 60]}>
            1. Find
          </Above>
          <Above k={k} at={[68, 22, 43]}>
            2. Bring
          </Above>
          <Above k={k} at={[135, 22, 38]}>
            3. Answer
          </Above>
        </>
      )}
    </Figure>
  );
}

// ---- Apps on one side, tools on the other, one plug between them ----
function McpFigure() {
  const tile = { w: 48, d: 26 };
  const step = 56;
  const bar = { x: 0, y: 49, w: 2 * step + tile.w, d: 18 };
  const far = 90;
  const rows = [
    { y: 0, names: ['Chat app', 'Editor', 'Agent'] },
    { y: far, names: ['Calendar', 'Files', 'Orders'] },
  ];

  return (
    <Figure
      label="Three AI apps in a row: a chat app, an editor and an agent. Three tools in another row: a calendar, files and orders. Between them is one long blue bar named MCP, and everything connects to it"
      caption="Every app and every tool needs only one connection"
      bounds={[{ x: 0, y: 0, z: 0, w: bar.w, d: far + tile.d, h: 10 }]}
    >
      {(k) => {
        /** The same plug on every cable, as with USB-C. */
        const plugs = (y: number) =>
          [0, 1, 2].map((i) => (
            <g key={i} className="shared">
              <Plate k={k} x={i * step + tile.w / 2 - 6} y={y} z={1} w={12} d={12} h={6} r={2.5} />
            </g>
          ));
        return (
          <>
            <path
              className="edges"
              d={[0, 1, 2]
                .map((i) => {
                  const x = i * step + tile.w / 2;
                  return (
                    k.seg(k.iso(x, tile.d, 0), k.iso(x, bar.y, 0)) +
                    k.seg(k.iso(x, bar.y + bar.d, 0), k.iso(x, far, 0))
                  );
                })
                .join('')}
            />
            {plugs(bar.y - 12)}
            {rows.map(({ y, names }, row) => (
              <g key={y}>
                {names.map((name, i) => (
                  <g key={name}>
                    <Plate k={k} x={i * step} y={y} z={0} {...tile} h={6} r={4} />
                    <FlatText k={k} x={i * step + 6} y={y + 16} z={6}>
                      {name}
                    </FlatText>
                  </g>
                ))}
                {/* The bar goes between the two rows */}
                {row === 0 && (
                  <g className="shared">
                    <Plate k={k} {...bar} z={0} h={10} r={5} />
                    <FlatText k={k} x={bar.w / 2 - 11} y={bar.y + 12.5} z={10}>
                      MCP
                    </FlatText>
                  </g>
                )}
                {row === 0 && plugs(bar.y + bar.d)}
              </g>
            ))}
          </>
        );
      }}
    </Figure>
  );
}

// ---- Round and round until the goal is reached ----
function AgentLoopFigure() {
  const size = 124;
  const middle = size / 2;
  const radius = 45;
  const tile = { w: 38, d: 20 };
  const steps = [
    { text: 'Plan', angle: -90 },
    { text: 'Act', angle: 0 },
    { text: 'Look', angle: 90 },
    { text: 'Adjust', angle: 180 },
  ].map(({ text, angle }) => ({
    text,
    x: middle + radius * Math.cos((angle * Math.PI) / 180) - tile.w / 2,
    y: middle + radius * Math.sin((angle * Math.PI) / 180) - tile.d / 2,
  }));

  return (
    <Figure
      label="The colleague stands in the middle of a ring. Four blue tiles sit on the ring, joined by arrows: Plan, Act, Look and Adjust, and then back to Plan"
      caption="An agent goes round until the goal is reached, or until it has to ask you"
      bounds={[
        { x: 0, y: 0, z: -3, w: size, d: size, h: 3 },
        { x: middle, y: middle, z: 0, w: 1, d: 1, h: 43 },
      ]}
      width={440}
    >
      {(k) => (
        <g transform="translate(20 0)">
          <Scene k={k} items={[floor(size, size)]} />
          <path className="edges" d={k.ring('z', [middle, middle, 0], radius, 64)} />
          {[-45, 45, 135, 225].map((angle) => {
            const a = (angle * Math.PI) / 180;
            const point = (r: number, along: number): [number, number, number] => [
              middle + r * Math.cos(a) - along * Math.sin(a),
              middle + r * Math.sin(a) + along * Math.cos(a),
              0,
            ];
            return (
              <path
                key={angle}
                className="lit"
                d={k.face([point(radius - 4, -3), point(radius, 5), point(radius + 4, -3)])}
              />
            );
          })}
          {steps.map(({ text, x, y }, i) => (
            <g key={text}>
              <g className="shared">
                <Plate k={k} x={x} y={y} z={0} {...tile} r={4} />
                <FlatText k={k} x={x + 6} y={y + 13} z={4}>
                  {text}
                </FlatText>
              </g>
              {/* Between the tiles behind and the tiles in front */}
              {i === 0 && <Scene k={k} items={colleague({ x: middle, y: middle, facing: 'y' })} />}
            </g>
          ))}
        </g>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const AI_TERMS_FIGURES = {
  NextWordFigure,
  ContextWindowFigure,
  MeaningMapFigure,
  RagFigure,
  McpFigure,
  AgentLoopFigure,
};
