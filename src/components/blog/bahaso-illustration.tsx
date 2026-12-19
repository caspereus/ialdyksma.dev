import { Solid } from '@/components/blog/post-illustration';
import {
  Figure,
  FlatText,
  Guides,
  Label,
  Name,
  Phone,
  Plate,
} from '@/components/blog/universal-illustration';

// Figures for the Bahaso case study, in the same style: the dark part is the one the story is
// about.

// ---- The same two modules, placed into each native app ----
function FlutterModulesFigure() {
  const size = { w: 60, d: 104 };
  const apart = 88;
  const lift = 30;
  const part = { w: 48, d: 20 };
  const apps = [
    { name: 'Android', x: 0, y: apart },
    { name: 'iOS', x: apart, y: 0 },
  ];
  const slots = [
    { text: 'Talk', at: 40 },
    { text: 'Quiz', at: 66 },
  ];

  return (
    <Figure
      label="An Android phone and an iPhone, each with two open slots. The same two dark modules, Talk and Quiz, are lowered into both"
      caption="Talk and Quiz are written once, and both native apps receive them"
      bounds={apps.flatMap(({ x, y }) => [
        { x, y, z: -20, ...size, h: 24 },
        { x: x + 6, y: y + slots[0].at, z: lift, ...part, h: 4 },
      ])}
      width={440}
    >
      {(k) => (
        <g transform="translate(20 0)">
          {apps.map(({ name, x, y }) => (
            <g key={name}>
              <Phone k={k} x={x} y={y} z={0} {...size} />
              {/* The native parts of the app */}
              <path className="ui" d={k.outline(x + 6, y + 12, 48, 14, 3, 4)} />
              <path className="ui" d={k.outline(x + 6, y + 31, 30, 3, 1.5, 4)} />
              <path className="ui" d={k.outline(x + 6, y + 91, 48, 6, 3, 4)} />
              {slots.map(({ text, at }) => (
                <g key={text}>
                  <path className="well" d={k.outline(x + 6, y + at, part.w, part.d, 3, 4)} />
                  <Guides k={k} x={x + 6} y={y + at} {...part} from={lift} to={4} />
                </g>
              ))}
              {slots.map(({ text, at }) => (
                <g key={text} className="shared">
                  <Plate k={k} x={x + 6} y={y + at} z={lift} {...part} h={4} r={3} />
                  <FlatText k={k} x={x + 14} y={y + at + 13} z={lift + 4} light>
                    {text}
                  </FlatText>
                </g>
              ))}
              <Name k={k} x={x + size.w} y={y + size.d}>
                {name}
              </Name>
            </g>
          ))}
        </g>
      )}
    </Figure>
  );
}

// ---- What a module brings with it when it moves into a native app ----
function HostAppFigure() {
  const size = { w: 122, d: 66 };
  const gap = 40;
  const tile = { w: 44, d: 20 };
  const tiles = [
    { text: 'Talk', x: 8 },
    { text: 'Quiz', x: 60 },
  ];

  return (
    <Figure
      label="A native app on top, with two openings in its screen. Below it the Talk and Quiz modules, and below those the Flutter engine they run on"
      caption="The modules bring the Flutter engine with them, behind a native screen"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 2 * gap + 4 }]}
      width={318}
    >
      {(k) => {
        const top = 2 * gap + 4;
        return (
          <>
            {/* The engine: a board with a chip on it */}
            <Plate k={k} x={0} y={0} z={0} {...size} />
            {[10, 24, 38, 52].map((x) => (
              <path key={x} className="etch" d={k.outline(x, 44, 8, 14, 2, 4)} />
            ))}
            <Plate k={k} x={72} y={40} z={4} w={22} d={20} h={5} r={2} />
            <path className="etch" d={k.outline(77, 45, 12, 10, 1, 9)} />
            {[8, 22].map((y) => (
              <path key={y} className="etch" d={k.outline(100, y, 14, 8, 2, 4)} />
            ))}

            <Plate k={k} x={0} y={0} z={gap} {...size} />
            {tiles.map(({ text, x }) => (
              <g key={text} className="shared">
                <Plate k={k} x={x} y={40} z={gap + 4} {...tile} h={4} r={3} />
                <FlatText k={k} x={x + 10} y={53} z={gap + 8} light>
                  {text}
                </FlatText>
              </g>
            ))}

            <Plate k={k} x={0} y={0} z={2 * gap} {...size} />
            <path className="ui" d={k.outline(8, 7, 96, 9, 3, top)} />
            <path className="ui" d={k.outline(8, 22, 40, 3, 1.5, top)} />
            <path className="ui" d={k.outline(8, 29, 26, 3, 1.5, top)} />
            {tiles.map(({ text, x }) => (
              <path key={text} className="well" d={k.outline(x, 40, tile.w, tile.d, 3, top)} />
            ))}

            <Label at={k.iso(size.w, 0, 2 * gap + 2)} name="Native app" note="Stays as it was" />
            <Label at={k.iso(size.w, 0, gap + 2)} name="Modules" note="Talk and Quiz" />
            <Label at={k.iso(size.w, 0, 2)} name="Engine" note="Flutter 1.0" />
          </>
        );
      }}
    </Figure>
  );
}

// ---- The lesson reads from the phone, and the network only keeps it current ----
function OfflineFirstFigure() {
  const size = { w: 112, d: 66 };
  const gap = 46;

  return (
    <Figure
      label="A lesson on top, stored data on the phone below it, and a server at the bottom. The link from the lesson to the stored data is solid. The link to the server is dashed"
      caption="The lesson always reads from the phone. The server can wait."
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 2 * gap + 4 }]}
      width={318}
    >
      {(k) => {
        const top = 2 * gap + 4;
        // Links run down from the front edges, where they stay in view
        const link = (x: number, y: number, from: number, to: number) =>
          k.seg(k.iso(x, y, from), k.iso(x, y, to));
        return (
          <>
            {/* Server: two racks */}
            <Plate k={k} x={0} y={0} z={0} {...size} />
            {[10, 60].map((x) => (
              <g key={x}>
                <Solid faces={k.slab({ x, y: 42, z: 4, w: 40, d: 16, h: 9, r: 2 })} />
                <path className="lit" d={k.ring('z', [x + 6, 50, 13], 1.6)} />
                <path className="ui" d={k.outline(x + 12, 48.5, 22, 3, 1.5, 13)} />
              </g>
            ))}
            <path className="guide" d={link(30, 50, gap, 13) + link(80, 50, gap, 13)} />

            {/* Stored lessons */}
            <Plate k={k} x={0} y={0} z={gap} {...size} />
            {[22, 56, 90].map((x) => (
              <g key={x} className="shared">
                <Solid faces={k.cylinder({ x, y: 50, z: gap + 4, radius: 11, h: 5 })} />
                <Solid faces={k.cylinder({ x, y: 50, z: gap + 10, radius: 11, h: 5 })} />
                <path className="mark" d={k.ring('z', [x, 50, gap + 15], 4)} />
              </g>
            ))}
            <path
              className="bright"
              d={[22, 56, 90].map((x) => link(x, 50, 2 * gap, gap + 15)).join('')}
            />

            {/* The lesson: a question with four answers */}
            <Plate k={k} x={0} y={0} z={2 * gap} {...size} />
            <path className="ui" d={k.outline(8, 9, 64, 4, 2, top)} />
            <path className="ui" d={k.outline(8, 17, 42, 4, 2, top)} />
            {[0, 1, 2, 3].map((i) => {
              const [x, y] = [8 + (i % 2) * 50, 29 + Math.floor(i / 2) * 16];
              return (
                <path
                  key={i}
                  className={i === 2 ? 'lit' : 'well'}
                  d={k.outline(x, y, 46, 12, 4, top)}
                />
              );
            })}

            <Label at={k.iso(size.w, 0, 2 * gap + 2)} name="Lesson" note="Always opens" />
            <Label at={k.iso(size.w, 0, gap + 2)} name="On the phone" note="Stored lessons" />
            <Label at={k.iso(size.w, 0, 2)} name="Server" note="Syncs when it can" />
          </>
        );
      }}
    </Figure>
  );
}

// Used by name in the .mdx files
export const BAHASO_FIGURES = {
  FlutterModulesFigure,
  HostAppFigure,
  OfflineFirstFigure,
};
