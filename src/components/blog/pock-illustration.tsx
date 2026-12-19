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
  sheet,
  type SheetProps,
} from '@/components/blog/story-illustration';
import {
  Figure,
  FlatText,
  Guides,
  Label,
  Name,
  Plate,
} from '@/components/blog/universal-illustration';

// Figures for the Pock case study. They follow one person, in the dark shirt, from a desk full of
// receipts to the same desk without them. What matters is dark, and the rest is light.

type Cast = Omit<PersonProps, 'colors' | 'hair'>;

const hero = (props: Cast) =>
  person({ ...props, hair: 'curly', colors: { shirt: 'ink', hair: 'ink' } });

const ROOM = { w: 124, d: 92 };
const ME = { x: 62, y: 26 };
const DESK = { x: 28, y: 38, w: 68, d: 26, h: 18 };

/** My desk, with me behind it. */
const room: Item[] = [
  floor(ROOM.w, ROOM.d),
  block([DESK.x, DESK.y, DESK.h - 3], [DESK.w, DESK.d, 3]),
  ...[DESK.x + 1, DESK.x + DESK.w - 4].map((x) =>
    block([x, DESK.y + 1, 0], [3, DESK.d - 2, DESK.h - 3]),
  ),
];

const ROOM_BOUNDS = [
  { x: 0, y: 0, z: -3, ...ROOM, h: 3 },
  { ...ME, z: 0, w: 1, d: 1, h: 60 },
];

/** Words above someone's head, with a line down to them. */
function Says({
  k,
  x,
  y,
  z = 43,
  children,
}: {
  k: Projection;
  x: number;
  y: number;
  z?: number;
  children: string;
}) {
  const [px, py] = k.iso(x, y, z);
  return (
    <>
      <path className="etch" d={`M${px} ${py - 5}v-18`} />
      <text x={px - 8} y={py - 31}>
        {children}
      </text>
    </>
  );
}

// ---- The end of the month, before ----
function WhereDidItGoFigure() {
  const sheets: SheetProps[] = [
    { x: 38, y: 50, z: DESK.h, turn: 18 },
    { x: 55, y: 53, z: DESK.h, turn: -24, rows: 3 },
    { x: 71, y: 50, z: DESK.h, turn: 8 },
    { x: 87, y: 52, z: DESK.h, turn: 32, rows: 3 },
    { x: 14, y: 24, turn: -15 },
    { x: 14, y: 56, turn: 28, rows: 3 },
    { x: 24, y: 78, turn: -8 },
    { x: 47, y: 76, turn: 35, rows: 3 },
    { x: 70, y: 80, turn: -20 },
    { x: 94, y: 78, turn: 12, rows: 3 },
    { x: 110, y: 58, turn: -32 },
    { x: 108, y: 28, turn: 14, rows: 3 },
  ];

  return (
    <Figure
      label="Someone in a dark shirt stands at their desk, with receipts scattered over the desk and all over the floor. The words above them are: Where did it go?"
      caption="The end of the month, before Pock"
      bounds={ROOM_BOUNDS}
      width={440}
    >
      {(k) => (
        <g transform="translate(20 0)">
          <Scene
            k={k}
            items={[
              ...room,
              ...hero({ ...ME, facing: 'y', arms: ['out', 'out'] }),
              ...sheets.map(sheet),
            ]}
          />
          <Says k={k} {...ME}>
            Where did it go?
          </Says>
        </g>
      )}
    </Figure>
  );
}

/** A cloud, as the outline around a few circles. */
const cloudOutline = (cx: number, cy: number): [number, number][] => {
  const puffs = [
    [0, 0, 13],
    [15, 4, 10],
    [-15, 4, 10],
    [5, -9, 10],
    [-6, 9, 10],
  ];
  return Array.from({ length: 72 }, (_, i) => {
    const angle = (i / 72) * 2 * Math.PI;
    const [ux, uy] = [Math.cos(angle), Math.sin(angle)];
    const reach = puffs.map(([px, py, r]) => {
      const along = px * ux + py * uy;
      const inside = along * along - (px * px + py * py - r * r);
      return inside < 0 ? 0 : along + Math.sqrt(inside);
    });
    const far = Math.max(...reach);
    return [cx + ux * far, cy + uy * far];
  });
};

// ---- Where the records go, and where they don't ----
function NoServerFigure() {
  const ground = { w: 140, d: 40 };
  const cloud = { x: 52, y: 20, z: 62 };
  const server = { x: 104, y: 7, w: 24, d: 26, h: 42 };

  return (
    <Figure
      label="The person in the dark shirt walks along with their phone. A dark cloud floats above them, joined to the phone. They walk towards a server, and nothing joins them to it"
      caption="Your records go where you go. The server gets nothing."
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: cloud.x - 22, y: cloud.y - 18, z: cloud.z, w: 46, d: 38, h: 6 },
      ]}
      width={352}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              floor(ground.w, ground.d),
              ...hero({ x: 46, y: 20, facing: 'x', arms: ['down', 'out'], walking: true }),
              block([56, 11, 19], [1.5, 7, 11], 'ink'),
              {
                box: { ...server, z: 0 },
                detail: (scene) =>
                  [6, 14, 22, 30].map((z) => (
                    <path
                      key={z}
                      className="etch"
                      d={
                        scene.face([
                          [server.x + 3, 33, z],
                          [server.x + 21, 33, z],
                          [server.x + 21, 33, z + 5],
                          [server.x + 3, 33, z + 5],
                        ]) + scene.ring('y', [server.x + 17, 33, z + 2.5], 0.8)
                      }
                    />
                  )),
              },
            ]}
          />
          <path
            className="guide"
            d={k.seg(k.iso(57, 14, 31), k.iso(57, 14, cloud.z))}
            style={{ stroke: 'var(--ink)' }}
          />
          <g className="shared">
            <Solid faces={k.extrude(cloudOutline(cloud.x, cloud.y), cloud.z, 6)} />
          </g>
          <FlatText k={k} x={cloud.x - 14} y={cloud.y + 4} z={cloud.z + 6} light>
            iCloud
          </FlatText>
          <Label
            at={k.iso(cloud.x + 22, cloud.y - 2, cloud.z + 3)}
            name="Your iCloud"
            note="Holds the backup"
          />
          <Label at={k.iso(128, 7, 32)} name="Server" note="Gets nothing" />
        </>
      )}
    </Figure>
  );
}

// ---- Every suggested amount needs a place on the receipt ----
function MarkedReceiptFigure() {
  const receipt = { w: 100, d: 92 };
  const tile = { w: 46, d: 20 };
  const lift = 30;
  const column = 48;
  // Far enough apart that a lifted amount doesn't cover the line behind it
  const rows = [
    { y: 8, amount: '18.500', name: 34 },
    { y: 62, amount: '63.500', name: 26 },
  ];
  // Past the corner of the receipt, so there is clearly nothing under it
  const dropped = { x: 134, y: 4 };

  return (
    <Figure
      label="The person in the dark shirt stands on a giant receipt, looking at two dark amounts that hover over the lines they match. A third amount, 81.000, floats beside the receipt as a dashed outline, with no line under it"
      caption="The model can suggest a name and a category. The amount has to be on the paper."
      bounds={[
        { x: 0, y: 0, z: 0, ...receipt, h: 4 },
        ...rows.map(({ y }) => ({ x: column, y, z: lift, ...tile, h: 4 })),
        { ...dropped, z: lift, ...tile, h: 4 },
        { x: 10, y: 24, z: 0, w: 8, d: 8, h: 47 },
      ]}
    >
      {(k) => (
        <>
          <Plate k={k} x={0} y={0} z={0} {...receipt} />
          <path className="ui" d={k.outline(30, 43, 60, 4, 2, 4)} />
          {rows.map(({ y, amount, name }) => (
            <g key={y}>
              <path className="ui" d={k.outline(8, y + 8, name, 4, 2, 4)} />
              <path className="well" d={k.outline(column, y, tile.w, tile.d, 3, 4)} />
              <Guides k={k} x={column} y={y} {...tile} from={lift} to={4} />
              <g className="shared">
                <Plate k={k} x={column} y={y} z={lift} {...tile} r={3} />
                <FlatText k={k} x={column + 8} y={y + 13} z={lift + 4} light>
                  {amount}
                </FlatText>
              </g>
            </g>
          ))}
          <Scene k={k} items={hero({ x: 16, y: 40, z: 4, facing: 'x', arms: ['down', 'out'] })} />
          <path
            className="guide"
            d={k.outline(dropped.x, dropped.y, tile.w, tile.d, 3, lift + 4)}
          />
          <FlatText k={k} x={dropped.x + 8} y={dropped.y + 13} z={lift + 4}>
            81.000
          </FlatText>
        </>
      )}
    </Figure>
  );
}

// ---- The bad day, and the two ways it can go ----
function BadDayFigure() {
  const page = { x: 58, y: 13, w: 44, d: 34 };
  const box = { x: 62, y: 8, z: 0, w: 48, d: 44, h: 15 };
  const blank = { x: 8, y: 72, w: 44, d: 34 };
  const top = 26.5;

  return (
    <Figure
      label="The person in the dark shirt lowers a page that can't be read into an open box, to keep it. On the floor beside them is the dashed outline of an empty page that was never started"
      caption="When a page can't be read, Pock puts it away safely. It doesn't start a new one over the top."
      bounds={[
        { ...box },
        { ...blank, z: -12, h: 12 },
        { x: 36, y: 20, z: 0, w: 10, d: 20, h: 43 },
      ]}
      width={330}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              ...hero({ x: 47, y: 30, facing: 'x', arms: ['out', 'out'] }),
              crate(box),
              {
                box: { ...page, z: 24.5, h: 2 },
                tint: 'ink',
                detail: (scene) => (
                  <path
                    d="M6 10c8-12 20-4 14 6s-16 8-8-4s26-8 22 4s-20 12-16 0s20-10 22 2s-12 10-18 6"
                    transform={scene.onPlane('top', [page.x, page.y, top])}
                    fill="none"
                    stroke="var(--surface)"
                    strokeWidth="1.5"
                  />
                ),
              },
            ]}
          />
          <path className="guide" d={k.outline(blank.x, blank.y, blank.w, blank.d, 3, 0)} />
          <FlatText k={k} x={blank.x + 7} y={blank.y + 20} z={0}>
            Empty
          </FlatText>
          <Label
            at={k.iso(page.x + page.w, page.y, 25)}
            to={318}
            name="Unreadable"
            note="Kept as it is"
          />
          <Name k={k} x={blank.x + blank.w} y={blank.y + blank.d}>
            Never started
          </Name>
        </>
      )}
    </Figure>
  );
}

// ---- The same desk, after ----
function ThereItIsFigure() {
  const phone = { x: 54, y: 41, w: 16, d: 20 };
  const top = DESK.h + 1.5;

  return (
    <Figure
      label="The same desk, with the receipts gone. A dark phone lies on it with a short list on the screen, next to a cup. The words above the person are: There it is"
      caption="The same desk, with everything in one place"
      bounds={ROOM_BOUNDS}
      width={440}
    >
      {(k) => (
        <g transform="translate(20 0)">
          <Scene
            k={k}
            items={[
              ...room,
              ...hero({ ...ME, facing: 'y', arms: ['down', 'out'] }),
              {
                box: { ...phone, z: DESK.h, h: 1.5 },
                tint: 'ink',
                detail: (scene) => (
                  <g className="shared">
                    {[3, 7, 11, 15].map((dy, i) => (
                      <path
                        key={dy}
                        className="mark"
                        d={
                          scene.quad(phone.x + 2, phone.y + dy, [6, 5, 7, 4][i], 1.6, top) +
                          scene.quad(phone.x + 11, phone.y + dy, 3, 1.6, top)
                        }
                      />
                    ))}
                  </g>
                ),
              },
              post([84, 51, DESK.h], 3, 7),
            ]}
          />
          <Says k={k} {...ME}>
            There it is
          </Says>
        </g>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const POCK_FIGURES = {
  WhereDidItGoFigure,
  NoServerFigure,
  MarkedReceiptFigure,
  BadDayFigure,
  ThereItIsFigure,
};
