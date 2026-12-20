import {
  Bar,
  Bug,
  FaceText,
  laptop,
  magnifier,
  On,
  rocket,
  standingPhone,
  standingWindow,
  Tick,
} from '@/components/blog/objects';
import { type Projection } from '@/components/blog/post-illustration';
import { block, floor, person, Scene } from '@/components/blog/story-illustration';
import { Figure, Name, Phone } from '@/components/blog/universal-illustration';

// Figures for the post on engineers owning testing: the blue part is what the testing is about,
// such as the step that is usually handed over, or the bug that was found.

const STAGES = ['Plan', 'Build', 'Test', 'Release'];

// ---- One engineer walks the whole way, over the step that is often handed over ----
function LifecycleFigure() {
  const stage = { w: 64, d: 64, h: 10 };
  const apart = 68;
  const at = (i: number) => i * apart;

  return (
    <Figure
      label="Four blocks in a row. Plan has a checklist on it, Build a laptop, Test a magnifying glass over a bug, and Release a rocket. The Test block is blue, and one engineer is walking across it"
      caption="The same person goes all the way, including the step we usually hand over"
      bounds={[
        { x: 0, y: 0, z: -14, w: apart * 3 + stage.w, d: stage.d, h: stage.h + 14 },
        { x: 0, y: 0, z: 0, w: 20, d: 20, h: 22 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              ...STAGES.map((name, i) =>
                block(
                  [at(i), 0, 0],
                  [stage.w, stage.d, stage.h],
                  name === 'Test' ? 'accent' : undefined,
                ),
              ),
              {
                ...block([at(0) + 14, 8, stage.h], [36, 48, 2]),
                detail: (scene) => (
                  <On k={scene} plane="top" at={[at(0) + 14, 8, stage.h + 2]}>
                    {[9, 21, 33].map((y) => (
                      <g key={y}>
                        <path className="edges" d={`M5 ${y}h6v6h-6z`} />
                        <Tick x={8} y={y + 3} size={3} />
                        <Bar x={15} y={y + 1} w={16} />
                      </g>
                    ))}
                  </On>
                ),
              },
              ...laptop([at(1) + 13, 18, stage.h]),
              ...magnifier([at(2) + 26, 40, stage.h], 16, () => <Bug x={0} y={0} scale={0.6} />),
              ...person({ x: at(2) + 44, y: 12, z: stage.h, facing: 'x', walking: true }),
              ...rocket([at(3) + 32, 32, stage.h]),
            ]}
          />
          {STAGES.map((name, i) => (
            <Name key={name} k={k} x={at(i) + 26} y={stage.d + 10}>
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
  const path = 100;
  const bug = { x: 130, y: 50 };
  const names = [
    { text: 'Script', at: [34, path, 41] },
    { text: 'Explorer', at: [88, 44, 44] },
  ] as const;

  return (
    <Figure
      label="The floor is the screen of an app. One person, the script, follows a dashed line from button to button. Another, the explorer, has left the line and points at a blue bug between two other parts of the screen"
      caption="A script stays on the path. An explorer finds the bug beside it"
      bounds={[{ x: 0, y: 0, z: -3, ...ground, h: 38 }]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              {
                ...floor(ground.w, ground.d),
                detail: (scene) => (
                  <On k={scene} plane="top" at={[0, 0, 0]}>
                    <path className="edges" d={`M0 14h${ground.w}`} />
                    {[8, 15, 22].map((x) => (
                      <circle key={x} className="ui" cx={x} cy="7" r="2.2" />
                    ))}
                    <path className="well" d="M12 24h44v48h-44z" />
                    <Bar x={18} y={32} w={30} h={5} />
                    <Bar x={18} y={42} w={22} h={5} />
                    <path className="well" d="M158 24h16v48h-16z" />
                    <path className="guide" d={`M14 ${path}H170`} />
                    {[62, 112, 158].map((x) => (
                      <Bar key={x} x={x - 12} y={path - 6} w={24} h={12} />
                    ))}
                    <Bug x={bug.x} y={bug.y} scale={1.1} />
                  </On>
                ),
              },
              ...person({ x: 88, y: 44, facing: 'x', arms: ['out', 'down'], hair: 'curly' }),
              ...person({ x: 34, y: path, facing: 'x', walking: true }),
            ]}
          />
          {names.map(({ text, at }) => {
            const [x, y] = k.iso(...at);
            return (
              <text key={text} x={x} y={y - 10} textAnchor="middle">
                {text}
              </text>
            );
          })}
        </>
      )}
    </Figure>
  );
}

// ---- One app split into areas, with an explorer in each and one confirmed bug ----
function BugBashFigure() {
  const tile = 78;
  const apart = 83;
  const size = apart + tile;
  const areas = [
    { name: 'Cart', column: 0, row: 0, hair: 'short' },
    { name: 'Profile', column: 1, row: 0, hair: 'long' },
    { name: 'Settings', column: 0, row: 1, hair: 'curly' },
    { name: 'Payment', column: 1, row: 1, hair: 'short' },
  ] as const;

  return (
    <Figure
      label="Four screens of one app, named Cart, Profile, Settings and Payment, with an explorer standing on each. The Payment screen is blue, and the explorer there has found a bug"
      caption="One area each. A finding counts as a bug once a test proves it"
      bounds={[
        { x: 0, y: 0, z: 0, w: size, d: size, h: 8 },
        { x: 0, y: 0, z: 0, w: 46, d: 46, h: 50 },
      ]}
    >
      {(k) => (
        <Scene
          k={k}
          items={areas.flatMap(({ name, column, row, hair }) => {
            const [x, y] = [column * apart, row * apart];
            const found = name === 'Payment';
            return [
              {
                ...block([x, y, 0], [tile, tile, 8], found ? 'accent' : undefined),
                detail: (scene: Projection) => (
                  <On k={scene} plane="top" at={[x, y, 8]}>
                    <FaceText x={tile / 2} y={tile - 9} size={11}>
                      {name}
                    </FaceText>
                    {found ? (
                      <Bug x={56} y={36} scale={0.95} />
                    ) : (
                      <>
                        <Bar x={42} y={12} w={28} h={6} />
                        <Bar x={42} y={24} w={20} h={6} />
                        <Bar x={42} y={42} w={28} h={12} />
                      </>
                    )}
                  </On>
                ),
              },
              ...person({
                x: x + 22,
                y: y + 34,
                z: 8,
                facing: found || column ? 'x' : 'y',
                arms: found ? ['out', 'down'] : ['down', 'down'],
                walking: !found,
                hair,
              }),
            ];
          })}
        />
      )}
    </Figure>
  );
}

// ---- The bug, the proof and the fix, handed over together ----
function EvidenceFigure() {
  const base = { w: 208, d: 50, h: 16 };
  const names = [
    { text: 'The bug', note: 'On video', x: 26, z: 75 },
    { text: 'The proof', note: 'A test', x: 89, z: 74 },
    { text: 'The fix', note: 'In code', x: 163, z: 79 },
  ];

  return (
    <Figure
      label="Three things stand side by side on one base, marked Pull request. A phone with a video of the bug, a test result with ticks, and a window of code with a line removed and a line added"
      caption="The bug on video, the test that proves it, and the fix, in one place"
      bounds={[
        { x: 0, y: 0, z: -base.h, ...base },
        { x: 8, y: 16, z: 0, w: 36, d: 4, h: 92 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              {
                ...block([0, 0, -base.h], [base.w, base.d, base.h]),
                detail: (scene) => (
                  <On k={scene} at={[0, base.d, 0]}>
                    <FaceText x={base.w / 2} y={base.h / 2} size={10}>
                      Pull request
                    </FaceText>
                  </On>
                ),
              },
              standingPhone([8, 16, 0], [36, 64], () => (
                <>
                  <path className="well" d="M6 12h24v32h-24z" />
                  {/* The bug is in the picture, so it stands with the phone */}
                  <g transform="translate(18 28) rotate(45)">
                    <Bug x={0} y={0} scale={0.62} />
                  </g>
                  <path className="mark" d="M8 50l7 4l-7 4z" />
                  <Bar x={17} y={52.5} w={13} h={3} />
                </>
              )),
              {
                ...block([66, 16, 0], [46, 2, 60]),
                detail: (scene) => (
                  <On k={scene} at={[66, 18, 60]}>
                    <FaceText x={23} y={9} size={9}>
                      Test
                    </FaceText>
                    {[20, 32, 44].map((y) => (
                      <g key={y}>
                        <Tick x={10} y={y + 2} size={4} />
                        <Bar x={19} y={y} w={20} />
                      </g>
                    ))}
                  </On>
                ),
              },
              standingWindow([130, 16, 0], [66, 60], () => (
                <>
                  <Bar x={14} y={6} w={34} />
                  <Bar x={20} y={14} w={26} />
                  <path className="well" d="M3 21h60v9h-60z" />
                  <path className="edges" d="M6 25.5h5" />
                  <Bar x={20} y={23.5} w={36} />
                  <g className="shared">
                    <path className="lit" d="M3 31h60v9h-60z" />
                    <path className="bright" d="M6 35.5h5M8.5 33v5" />
                    <Bar className="mark" x={20} y={33.5} w={30} />
                  </g>
                  <Bar x={14} y={44} w={22} />
                </>
              )),
            ]}
          />
          {names.map(({ text, note, x, z }) => {
            const [px, py] = k.iso(x, 18, z);
            return (
              <g key={text}>
                <text x={px} y={py - 22} textAnchor="middle">
                  {text}
                </text>
                <text className="note" x={px} y={py - 5} textAnchor="middle">
                  {note}
                </text>
              </g>
            );
          })}
        </>
      )}
    </Figure>
  );
}

// ---- The same route through the app on every run ----
function FixedStepsFigure() {
  const size = { w: 46, d: 88 };
  const apart = 66;
  const runs = [0, 1, 2];
  // What each step taps, from the top of the screen down
  const stops = [
    { x: 14, y: 20 },
    { x: 32, y: 45 },
    { x: 14, y: 70 },
  ];

  return (
    <Figure
      label="Three phones named Run 1, Run 2 and Run 3. Each shows the same screen with the same three taps on it, numbered 1, 2 and 3"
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
          return (
            <g key={i}>
              <Phone k={k} x={x} y={y} z={0} {...size} />
              <On k={k} plane="top" at={[x, y, 4]}>
                {stops.map((stop, step) => (
                  <Bar key={step} x={5} y={stop.y - 9} w={36} h={18} />
                ))}
                <path
                  className="bright"
                  d={`M${stops.map((stop) => `${stop.x} ${stop.y}`).join('L')}`}
                />
                {stops.map((stop, step) => (
                  <g key={step}>
                    <circle className="lit" cx={stop.x} cy={stop.y} r="7.5" />
                    <FaceText {...stop} size={10}>
                      {step + 1}
                    </FaceText>
                  </g>
                ))}
              </On>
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
