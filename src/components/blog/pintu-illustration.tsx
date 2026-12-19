import { line } from '@/components/blog/post-illustration';
import {
  Figure,
  FlatText,
  Guides,
  Label,
  Name,
  Plate,
} from '@/components/blog/universal-illustration';

// Figures for the Pintu case studies, in the same style: the dark part is the one the story is
// about.

// ---- An order passes its guards before it meets the market ----
function OrderGuardsFigure() {
  const size = { w: 132, d: 64 };
  const gap = 42;
  const tile = { w: 38, d: 18 };
  const guards = [
    { text: 'Price', x: 5 },
    { text: 'Stop', x: 47 },
    { text: 'Reduce', x: 89 },
  ];
  // Sizes waiting at each price, on both sides of the book
  const book = [52, 40, 46, 28];

  return (
    <Figure
      label="An order on top, three dark guards below it, and the market's order book at the bottom"
      caption="Price protection, stop-limit and reduce-only sit between the order and the market"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 2 * gap + 8 }]}
      width={318}
    >
      {(k) => {
        const top = 2 * gap + 4;
        const links = (from: number, to: number) => (
          <path
            className="guide"
            d={guards.map(({ x }) => line(k, [x + 34, 44, from], [x + 34, 44, to])).join('')}
          />
        );
        return (
          <>
            <Plate k={k} x={0} y={0} z={0} {...size} />
            {book.map((w, i) => (
              <g key={w}>
                <path className="ui" d={k.outline(62 - w, 8 + i * 13, w, 8, 2, 4)} />
                <path className="well" d={k.outline(70, 8 + i * 13, book[3 - i], 8, 2, 4)} />
              </g>
            ))}
            {links(gap, 4)}

            <Plate k={k} x={0} y={0} z={gap} {...size} />
            {guards.map(({ text, x }) => (
              <g key={text} className="shared">
                <Plate k={k} x={x} y={41} z={gap + 4} {...tile} h={4} r={3} />
                <FlatText k={k} x={x + 4} y={53} z={gap + 8} light>
                  {text}
                </FlatText>
              </g>
            ))}
            {links(2 * gap, gap + 8)}

            {/* The order form: two fields and a button */}
            <Plate k={k} x={0} y={0} z={2 * gap} {...size} />
            <path className="well" d={k.outline(8, 8, 54, 14, 3, top)} />
            <path className="well" d={k.outline(70, 8, 54, 14, 3, top)} />
            <path className="ui" d={k.outline(8, 28, 80, 4, 2, top)} />
            <Plate k={k} x={8} y={41} z={top} w={116} d={16} h={3} r={4} />
            <FlatText k={k} x={54} y={52} z={top + 3}>
              Long
            </FlatText>

            <Label at={k.iso(size.w, 0, 2 * gap + 2)} name="Order" note="What you ask for" />
            <Label at={k.iso(size.w, 0, gap + 2)} name="Guards" note="Limit surprises" />
            <Label at={k.iso(size.w, 0, 2)} name="Market" note="Moves all the time" />
          </>
        );
      }}
    </Figure>
  );
}

// ---- Separate money behind each position, or one balance behind all ----
function MarginModesFigure() {
  const tile = { w: 40, d: 26 };
  const step = 32;
  const base = { w: 52, d: 3 * step + 6 };
  const apart = 92;
  const lift = 22;
  const positions = [0, 1, 2].map((i) => 6 + i * step);
  const modes = [
    { name: 'Isolated', x: 0, y: apart },
    { name: 'Cross', x: apart, y: 0 },
  ];

  return (
    <Figure
      label="Two sets of three positions. On the left each position stands on its own dark block of margin. On the right all three stand on one shared dark block"
      caption="Isolated margin keeps positions apart. Cross margin puts one balance behind all of them."
      bounds={modes.map(({ x, y }) => ({ x, y, z: -20, ...base, h: 20 + lift + 4 }))}
      width={440}
    >
      {(k) => (
        <g transform="translate(20 0)">
          {modes.map(({ name, x, y }) => (
            <g key={name}>
              <g className="shared">
                {name === 'Cross' ? (
                  <Plate k={k} x={x} y={y} z={0} {...base} h={8} />
                ) : (
                  positions.map((dy) => (
                    <Plate
                      key={dy}
                      k={k}
                      x={x}
                      y={y + dy - 3}
                      z={0}
                      w={base.w}
                      d={tile.d + 2}
                      h={8}
                      r={4}
                    />
                  ))
                )}
              </g>
              {positions.map((dy) => (
                <g key={dy}>
                  <Guides k={k} x={x + 6} y={y + dy - 1} {...tile} d={22} from={lift} to={8} />
                  <Plate k={k} x={x + 6} y={y + dy - 1} z={lift} {...tile} d={22} h={4} r={3} />
                  <path className="ui" d={k.outline(x + 11, y + dy + 4, 20, 3, 1.5, lift + 4)} />
                  <path className="ui" d={k.outline(x + 11, y + dy + 11, 12, 3, 1.5, lift + 4)} />
                </g>
              ))}
              <Name k={k} x={x + base.w} y={y + base.d}>
                {name}
              </Name>
            </g>
          ))}
        </g>
      )}
    </Figure>
  );
}

// ---- The app as six equal layers, two of them gone: a third, to scale ----
function AppSizeFigure() {
  const size = { w: 64, d: 64 };
  const layer = 9;
  const apart = 92;
  const stacks = [
    { name: 'Before', x: 0, y: apart, kept: 6 },
    { name: 'After', x: apart, y: 0, kept: 4 },
  ];
  const height = 6 * layer;

  return (
    <Figure
      label="Two stacks. The first is six layers tall. The second is four layers tall, with a dashed outline where the other two were"
      caption="App size at its best result, 33% smaller. Heights are to scale."
      bounds={stacks.map(({ x, y }) => ({ x, y, z: -20, ...size, h: 20 + height }))}
      width={400}
    >
      {(k) => (
        <g transform="translate(40 0)">
          {stacks.map(({ name, x, y, kept }) => (
            <g key={name}>
              <g className={name === 'After' ? 'shared' : undefined}>
                {Array.from({ length: kept }, (_, i) => (
                  <Plate key={i} k={k} x={x} y={y} z={i * layer} {...size} h={layer - 2} />
                ))}
              </g>
              {kept < 6 && (
                <>
                  <Guides k={k} x={x} y={y} {...size} from={height - 2} to={kept * layer - 2} />
                  <path className="guide" d={k.outline(x, y, size.w, size.d, 6, height - 2)} />
                </>
              )}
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

// ---- A file of translation keys, where some no longer belong to any screen ----
function TranslationKeysFigure() {
  const size = { w: 150, d: 92 };
  const row = { w: 62, d: 11 };
  // The ones no screen uses any more
  const unused = new Set([1, 4, 6, 9]);
  const rows = Array.from({ length: 10 }, (_, i) => ({
    x: 9 + (i % 2) * 70,
    y: 9 + Math.floor(i / 2) * 16,
  }));

  return (
    <Figure
      label="A sheet with ten rows of text keys. Six are solid and dark. Four are empty dashed outlines"
      caption="Keys without a screen stay in the file until someone removes them"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 8 }]}
      width={400}
    >
      {(k) => (
        <g transform="translate(40 0)">
          <Plate k={k} x={0} y={0} z={0} {...size} />
          {rows.map(({ x, y }, i) =>
            unused.has(i) ? (
              <path key={i} className="guide" d={k.outline(x, y, row.w, row.d, 3, 4)} />
            ) : (
              <g key={i} className="shared">
                <Plate k={k} x={x} y={y} z={4} {...row} h={3} r={3} />
                <path className="mark" d={k.outline(x + 5, y + 4, 16, 3, 1.5, 7)} />
                <path className="mark" d={k.outline(x + 26, y + 4, 30, 3, 1.5, 7)} />
              </g>
            ),
          )}
        </g>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const PINTU_FIGURES = {
  OrderGuardsFigure,
  MarginModesFigure,
  AppSizeFigure,
  TranslationKeysFigure,
};
