import { line, type Projection } from '@/components/blog/post-illustration';
import {
  Figure,
  FlatText,
  Guides,
  Label,
  Phone,
  Plate,
} from '@/components/blog/universal-illustration';

// Figures for the post on real-time crypto apps. As in the case studies, the blue part is the one
// the story is about.

const SCREEN = { w: 50, d: 84 };
const SHEET = { w: 42, d: 70 };

/** Price rows on a sheet: a coin, its name and its price. */
const rows = (k: Projection, x: number, y: number, z: number, mark: string) =>
  [0, 1, 2, 3, 4].map((row) => {
    const top = y + 6 + row * 13;
    return (
      <g key={row}>
        <path className={mark} d={k.ring('z', [x + 7, top + 3, z], 3)} />
        <path className={mark} d={k.outline(x + 13, top + 1.5, 10, 3, 1.5, z)} />
        <path className={mark} d={k.outline(x + 29, top + 1.5, 9, 3, 1.5, z)} />
      </g>
    );
  });

// ---- A render for every tick, against one for the batch ----
function BatchingFigure() {
  const apart = 78;
  const ticks = Array.from({ length: 8 }, (_, i) => 12 + i * 7);
  const lift = 34;
  const left = { x: 0, y: apart };
  const right = { x: apart, y: 0 };

  const name = (k: Projection, { x, y }: { x: number; y: number }, text: string, note: string) => {
    const [px, py] = k.iso(x + SCREEN.w, y + SCREEN.d, 0);
    return (
      <>
        <text x={px} y={py + 22} textAnchor="middle">
          {text}
        </text>
        <text className="note" x={px} y={py + 40} textAnchor="middle">
          {note}
        </text>
      </>
    );
  };

  return (
    <Figure
      label="Two phones. Eight separate updates are stacked above the first. A single blue update hovers above the second"
      caption="The same ticks, drawn eight times or once"
      bounds={[
        { ...left, z: -28, ...SCREEN, h: 32 },
        { ...right, z: -28, ...SCREEN, h: 32 },
        { x: left.x + 4, y: left.y + 9, z: 0, ...SHEET, h: ticks[ticks.length - 1] + 2 },
      ]}
      width={440}
    >
      {(k) => (
        <g transform="translate(20 0)">
          <Phone k={k} {...left} z={0} {...SCREEN} />
          {ticks.map((z) => (
            <Plate key={z} k={k} x={left.x + 4} y={left.y + 9} z={z} {...SHEET} h={1.5} r={3} />
          ))}
          {rows(k, left.x + 4, left.y + 9, ticks[ticks.length - 1] + 1.5, 'ui')}
          {name(k, left, 'Every tick', '8 redraws')}

          <Phone k={k} {...right} z={0} {...SCREEN} />
          <path className="well" d={k.outline(right.x + 4, right.y + 9, SHEET.w, SHEET.d, 3, 4)} />
          <Guides k={k} x={right.x + 4} y={right.y + 9} {...SHEET} from={lift} to={4} />
          <g className="shared">
            <Plate k={k} x={right.x + 4} y={right.y + 9} z={lift} {...SHEET} h={3} r={3} />
            {rows(k, right.x + 4, right.y + 9, lift + 3, 'mark')}
          </g>
          {name(k, right, 'One batch', '1 redraw')}
        </g>
      )}
    </Figure>
  );
}

// ---- Six fields arrive, three get through ----
function FilteringFigure() {
  const size = { w: 132, d: 64 };
  const gap = 42;
  const field = { w: 38, d: 16 };
  const columns = [5, 47, 89];
  const kept = ['price', 'vol', '24h %'];
  const skipped = ['id', 'seq', 'time'];
  const near = 43;
  // Each kept field drops from the right end of its tile, so the line stays clear of the name
  const drop = (k: Projection, x: number, from: number, to: number) => (
    <path key={x} className="guide" d={line(k, [x + 33, near + 3, from], [x + 33, near + 3, to])} />
  );

  return (
    <Figure
      label="A message with six fields above a filter with three openings. Price, volume and 24 hour change drop through to the store. The other three stay behind"
      caption="Only the fields people look at reach the store"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 2 * gap + 8 }]}
      width={318}
    >
      {(k) => (
        <>
          <Plate k={k} x={0} y={0} z={0} {...size} />
          {columns.map((x, i) => (
            <g key={x} className="shared">
              <Plate k={k} x={x} y={near} z={4} {...field} h={4} r={3} />
              <FlatText k={k} x={x + 4} y={near + 11} z={8}>
                {kept[i]}
              </FlatText>
            </g>
          ))}
          {columns.map((x) => drop(k, x, gap, 8))}

          <Plate k={k} x={0} y={0} z={gap} {...size} />
          {columns.map((x) => (
            <path key={x} className="well" d={k.outline(x, near, field.w, field.d, 3, gap + 4)} />
          ))}
          {columns.map((x) => drop(k, x, 2 * gap, gap + 4))}

          <Plate k={k} x={0} y={0} z={2 * gap} {...size} />
          {columns.map((x, i) => (
            <g key={x}>
              <Plate k={k} x={x} y={12} z={2 * gap + 4} {...field} h={4} r={3} />
              <FlatText k={k} x={x + 4} y={23} z={2 * gap + 8}>
                {skipped[i]}
              </FlatText>
            </g>
          ))}
          {columns.map((x, i) => (
            <g key={x} className="shared">
              <Plate k={k} x={x} y={near} z={2 * gap + 4} {...field} h={4} r={3} />
              <FlatText k={k} x={x + 4} y={near + 11} z={2 * gap + 8}>
                {kept[i]}
              </FlatText>
            </g>
          ))}

          <Label at={k.iso(size.w, 0, 2 * gap + 2)} name="Message" note="Every field" />
          <Label at={k.iso(size.w, 0, gap + 2)} name="Filter" note="Skips the rest" />
          <Label at={k.iso(size.w, 0, 2)} name="Store" note="Only what shows" />
        </>
      )}
    </Figure>
  );
}

// ---- Raw numbers go in, display-ready text comes out ----
function NormalizingFigure() {
  const lanes = [
    { raw: '64123.487100', width: 70, ready: '64,123.49' },
    { raw: '0.0299173', width: 54, ready: '+2.99%' },
    { raw: '1203948571.2', width: 70, ready: '1.20B' },
  ];
  const lane = { d: 16, step: 24 };
  const gate = { x: 88, y: 0, w: 44, d: 72, h: 18 };
  const out = { x: 146, w: 54 };
  const belt = { x: 0, y: 0, w: out.x + out.w + 6, d: gate.d };

  return (
    <Figure
      label="Three raw numbers of uneven length pass through a blue formatting gate and come out as short, even, formatted values"
      caption="Raw numbers are formatted once, before any component renders them"
      bounds={[{ ...belt, z: -4, h: 4 + gate.h }]}
    >
      {(k) => (
        <>
          <Plate k={k} {...belt} z={-4} />
          {lanes.map(({ raw, width }, i) => {
            const y = 4 + i * lane.step;
            return (
              <g key={raw}>
                <Plate k={k} x={5} y={y} z={0} w={width} d={lane.d} h={4} r={3} />
                <FlatText k={k} x={10} y={y + 11} z={4}>
                  {raw}
                </FlatText>
                <path
                  className="guide"
                  d={line(k, [5 + width + 3, y + 8, 0], [gate.x, y + 8, 0])}
                />
              </g>
            );
          })}
          <g className="shared">
            <Plate k={k} {...gate} z={0} r={3} />
          </g>
          <FlatText k={k} x={gate.x + 6} y={gate.d / 2 + 3} z={gate.h}>
            Format
          </FlatText>
          {lanes.map(({ ready }, i) => {
            const y = 4 + i * lane.step;
            return (
              <g key={ready}>
                <path
                  className="edges"
                  d={line(k, [gate.x + gate.w, y + 8, 0], [out.x, y + 8, 0])}
                />
                <Plate k={k} x={out.x} y={y} z={0} w={out.w} d={lane.d} h={4} r={3} />
                <FlatText k={k} x={out.x + 5} y={y + 11} z={4}>
                  {ready}
                </FlatText>
              </g>
            );
          })}
        </>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const CRYPTO_FIGURES = {
  BatchingFigure,
  FilteringFigure,
  NormalizingFigure,
};
