import { line } from '@/components/blog/post-illustration';
import {
  block,
  floor,
  type Item,
  person,
  Scene,
  sheet,
} from '@/components/blog/story-illustration';
import { Figure, Name, Phone } from '@/components/blog/universal-illustration';

// Figures for the post on engineers owning testing: the blue part is what the testing is about,
// such as the step that is usually handed over, or the bug that was found.

const STAGES = ['Plan', 'Build', 'Test', 'Release'];

// ---- One engineer walks the whole way, over the step that is often handed over ----
function LifecycleFigure() {
  const stage = { w: 52, d: 52, h: 14 };
  const apart = 56;
  const middle = stage.d / 2;

  return (
    <Figure
      label="Four blocks in a row, named Plan, Build, Test and Release. The Test block is blue, and one engineer is walking across it towards Release"
      caption="The same person goes all the way, including the step we usually hand over"
      bounds={[
        { x: 0, y: 0, z: -14, w: apart * 3 + stage.w, d: stage.d, h: stage.h + 14 },
        { x: apart * 2, y: 0, z: 0, w: stage.w, d: stage.d, h: stage.h + 42 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              ...STAGES.map((name, i) =>
                block(
                  [i * apart, 0, 0],
                  [stage.w, stage.d, stage.h],
                  name === 'Test' ? 'accent' : undefined,
                ),
              ),
              ...person({
                x: apart * 2 + stage.w / 2,
                y: middle,
                z: stage.h,
                facing: 'x',
                walking: true,
              }),
            ]}
          />
          {STAGES.map((name, i) => (
            <Name key={name} k={k} x={i * apart + middle - 4} y={stage.d + 8}>
              {name}
            </Name>
          ))}
        </>
      )}
    </Figure>
  );
}

// ---- A scripted test keeps to its path, and an explorer finds what is beside it ----
function ExploreFigure() {
  const ground = { w: 184, d: 124 };
  const path = { y: 84, d: 26 };
  const middle = path.y + path.d / 2;

  return (
    <Figure
      label="One person walks along a marked path. Another has left the path and points at a small blue block standing between grey buildings"
      caption="A script stays on the path. An explorer finds what is beside it"
      bounds={[{ x: 0, y: 0, z: -3, ...ground, h: 46 }]}
    >
      {(k) => (
        <Scene
          k={k}
          items={[
            {
              ...floor(ground.w, ground.d),
              detail: (scene) => (
                <>
                  <path className="ui" d={scene.outline(0, path.y, ground.w, path.d, 0, 0)} />
                  <path className="guide" d={line(scene, [6, middle, 0], [178, middle, 0])} />
                </>
              ),
            },
            block([10, 12, 0], [34, 34, 30]),
            block([148, 12, 0], [26, 40, 20]),
            ...person({ x: 76, y: 44, facing: 'x', arms: ['out', 'down'], hair: 'curly' }),
            block([104, 36, 0], [16, 16, 16], 'accent'),
            ...person({ x: 60, y: middle, facing: 'x', walking: true }),
          ]}
        />
      )}
    </Figure>
  );
}

// ---- One app split into areas, with an explorer in each and one confirmed bug ----
function BugBashFigure() {
  const tile = 70;
  const apart = 76;
  const size = apart + tile;
  const explorers = [
    { column: 0, row: 0, hair: 'short' },
    { column: 1, row: 0, hair: 'long' },
    { column: 0, row: 1, hair: 'curly' },
    { column: 1, row: 1, hair: 'short' },
  ] as const;

  return (
    <Figure
      label="Four square areas of one app, with an explorer standing in each. The nearest area is blue, and a sheet of paper lies beside the explorer there"
      caption="One area each. A finding counts as a bug once a test proves it"
      bounds={[
        { x: 0, y: 0, z: 0, w: size, d: size, h: 10 },
        { x: 0, y: 0, z: 0, w: 60, d: 60, h: 52 },
      ]}
    >
      {(k) => (
        <Scene
          k={k}
          items={explorers.flatMap(({ column, row, hair }) => {
            const [x, y] = [column * apart, row * apart];
            const found = column === 1 && row === 1;
            return [
              block([x, y, 0], [tile, tile, 10], found ? 'accent' : undefined),
              ...person({
                x: x + 26,
                y: y + 32,
                z: 10,
                facing: column ? 'x' : 'y',
                arms: found ? ['out', 'down'] : ['down', 'down'],
                walking: !found,
                hair,
              }),
              ...(found ? [sheet({ x: x + 54, y: y + 34, z: 10, rows: 5, tint: 'accent' })] : []),
            ];
          })}
        />
      )}
    </Figure>
  );
}

// ---- The bug, the proof and the fix, handed over together ----
function EvidenceFigure() {
  const ground = { w: 190, d: 104 };
  const table = { x: 52, y: 26, w: 86, d: 52, h: 14 };
  const recording: Item = {
    box: { x: 58, y: 31, z: table.h, w: 24, d: 42, h: 4 },
    draw: (k) => (
      <>
        <Phone k={k} x={58} y={31} z={table.h} w={24} d={42} />
        {/* A play mark, for the video */}
        <path className="ui" d={k.ring('z', [70, 52, table.h + 4], 7)} />
      </>
    ),
  };

  return (
    <Figure
      label="An engineer stands at one end of a low table and two teammates at the other. On the table are a phone with a recording, a sheet of paper and a blue block"
      caption="The bug on video, the test that proves it, and the fix, in one place"
      bounds={[{ x: 0, y: 0, z: -3, ...ground, h: 46 }]}
    >
      {(k) => (
        <Scene
          k={k}
          items={[
            floor(ground.w, ground.d),
            block([table.x, table.y, 0], [table.w, table.d, table.h]),
            recording,
            sheet({ x: 95, y: 62, z: table.h, rows: 6 }),
            block([112, 32, table.h], [16, 16, 12], 'accent'),
            ...person({ x: 30, y: 52, facing: 'x', arms: ['out', 'down'] }),
            ...person({ x: 166, y: 28, facing: '-x', hair: 'long' }),
            ...person({ x: 166, y: 84, facing: '-x', hair: 'curly' }),
          ]}
        />
      )}
    </Figure>
  );
}

// ---- The same route through the app on every run ----
function FixedStepsFigure() {
  const size = { w: 46, d: 88 };
  const apart = 66;
  const runs = [0, 1, 2];
  const stops = [
    [12, 20],
    [34, 38],
    [12, 56],
    [34, 74],
  ];

  return (
    <Figure
      label="Three phones named Run 1, Run 2 and Run 3. The same blue route, with four stops, crosses the screen of each one"
      caption="The same steps on every run, so the numbers can be compared"
      bounds={runs.map((i) => ({
        x: i * apart,
        y: (2 - i) * apart,
        z: -14,
        ...size,
        h: 18,
      }))}
    >
      {(k) =>
        runs.map((i) => {
          const [x, y] = [i * apart, (2 - i) * apart];
          const at = stops.map(([dx, dy]): [number, number, number] => [x + dx, y + dy, 4]);
          return (
            <g key={i}>
              <Phone k={k} x={x} y={y} z={0} {...size} />
              <path
                className="bright"
                d={at
                  .slice(1)
                  .map((to, step) => line(k, at[step], to))
                  .join('')}
              />
              {at.map((stop, step) => (
                <path key={step} className="lit" d={k.ring('z', stop, 4.5)} />
              ))}
              <Name k={k} x={x + size.w} y={y + size.d}>
                {`Run ${i + 1}`}
              </Name>
            </g>
          );
        })
      }
    </Figure>
  );
}

// Used by name in the .mdx files
export const LIFECYCLE_FIGURES = {
  LifecycleFigure,
  ExploreFigure,
  BugBashFigure,
  EvidenceFigure,
  FixedStepsFigure,
};
