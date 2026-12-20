import { line } from '@/components/blog/post-illustration';
import {
  Figure,
  FlatText,
  Guides,
  Label,
  Name,
  Plate,
} from '@/components/blog/universal-illustration';

// Figures for the Pintu Futures case study. Each one draws a question behind a decision, and the
// blue part is the answer.

// ---- The screen, built up from what it can cost ----
function WorstCaseFirstFigure() {
  const size = { w: 124, d: 64 };
  const gap = 38;
  const candles = [10, 16, 12, 22, 18, 26, 20, 30];

  return (
    <Figure
      label="Three layers. The blue one at the bottom answers what I can lose, the one above it how I am doing, and the top one what I can do"
      caption="Read it from the bottom: the worst case is the layer everything else stands on"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 2 * gap + 11 }]}
      width={300}
    >
      {(k) => (
        <>
          <g className="shared">
            <Plate k={k} x={0} y={0} z={0} {...size} h={8} />
            <path className="mark" d={k.outline(8, 47, 44, 5, 2.5, 8)} />
            <path className="mark" d={k.outline(60, 47, 24, 5, 2.5, 8)} />
          </g>
          <Guides k={k} x={0} y={0} {...size} from={gap} to={8} />

          <Plate k={k} x={0} y={0} z={gap} {...size} />
          {candles.map((length, i) => (
            <path
              key={length}
              className="ui"
              d={k.outline(10 + i * 14, 54 - length, 7, length, 2, gap + 4)}
            />
          ))}
          <Guides k={k} x={0} y={0} {...size} from={2 * gap} to={gap + 4} />

          <Plate k={k} x={0} y={0} z={2 * gap} {...size} />
          <path className="well" d={k.outline(8, 8, 108, 12, 3, 2 * gap + 4)} />
          <path className="ui" d={k.outline(8, 27, 60, 4, 2, 2 * gap + 4)} />
          <Plate k={k} x={8} y={40} z={2 * gap + 4} w={108} d={16} h={3} r={4} />
          <FlatText k={k} x={50} y={51} z={2 * gap + 7}>
            Open
          </FlatText>

          <Label at={k.iso(size.w, 0, 2 * gap + 2)} name="What can I do?" note="Decided last" />
          <Label at={k.iso(size.w, 0, gap + 2)} name="How am I doing?" note="Decided second" />
          <Label at={k.iso(size.w, 0, 4)} name="What can I lose?" note="Decided first" />
        </>
      )}
    </Figure>
  );
}

// ---- The same position with less and less margin under it ----
function RoomToFallFigure() {
  const tile = { w: 28, d: 28 };
  const step = 46;
  const height = 80;
  const leverages = [1, 2, 5, 10];

  return (
    <Figure
      label="Four blocks of the same height. The blue part on top is the margin: all of the block at 1x, half at 2x, a fifth at 5x and a tenth at 10x"
      caption="The same position each time. Blue is your margin, and how far the price can fall before it is gone. To scale, before fees."
      bounds={[{ x: 0, y: 0, z: -10, w: 3 * step + tile.w, d: tile.d, h: 10 + height }]}
      width={400}
    >
      {(k) => (
        <g transform="translate(40 0)">
          {leverages.map((leverage, i) => {
            const margin = height / leverage;
            const x = i * step;
            return (
              <g key={leverage}>
                {leverage > 1 && (
                  <Plate k={k} x={x} y={0} z={0} {...tile} h={height - margin} r={3} />
                )}
                <g className="shared">
                  <Plate k={k} x={x} y={0} z={height - margin} {...tile} h={margin} r={3} />
                </g>
                <Name k={k} x={x + tile.w} y={tile.d}>
                  {`${leverage}x`}
                </Name>
              </g>
            );
          })}
        </g>
      )}
    </Figure>
  );
}

// ---- One change, and every part of the screen that has to follow it ----
function OneMomentFigure() {
  const size = { w: 152, d: 56 };
  const tile = { w: 44, d: 40 };
  const lift = 46;
  const parts = [
    { text: 'Price', x: 4 },
    { text: 'Position', x: 54 },
    { text: 'Balance', x: 104 },
  ];

  return (
    <Figure
      label="Three separate parts of a screen, price, position and balance, each joined by dashed lines to one blue sheet below them"
      caption="Three parts, one moment. If one of them is late, the whole screen looks wrong."
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: lift + 4 }]}
      width={420}
    >
      {(k) => (
        <g transform="translate(30 0)">
          <g className="shared">
            <Plate k={k} x={0} y={0} z={0} {...size} h={6} />
            <FlatText k={k} x={46} y={51} z={6}>
              The same moment
            </FlatText>
          </g>
          {parts.map(({ text, x }) => (
            <g key={text}>
              <Guides k={k} x={x} y={2} {...tile} from={lift} to={6} />
              <Plate k={k} x={x} y={2} z={lift} {...tile} r={4} />
              <FlatText k={k} x={x + 5} y={14} z={lift + 4}>
                {text}
              </FlatText>
              <path className="ui" d={k.outline(x + 5, 21, 32, 5, 2, lift + 4)} />
              <path className="ui" d={k.outline(x + 5, 30, 20, 5, 2, lift + 4)} />
            </g>
          ))}
        </g>
      )}
    </Figure>
  );
}

// ---- The more a mistake costs, the taller the step in front of it ----
function CostOfMistakeFigure() {
  const tile = { w: 44, d: 44 };
  const step = 66;
  const actions = [
    { name: 'Look', h: 5 },
    { name: 'Prepare', h: 20 },
    { name: 'Commit', h: 50 },
  ];

  return (
    <Figure
      label="Three steps, each taller than the one before: look, prepare and commit. The tallest, commit, is blue"
      caption="The height is how much the screen should slow you down. It grows with the cost of a mistake."
      bounds={actions.map(({ h }, i) => ({ x: i * step, y: 0, z: -10, ...tile, h: 10 + h }))}
      width={420}
    >
      {(k) => (
        <g transform="translate(30 0)">
          {actions.map(({ name, h }, i) => (
            <g key={name} className={name === 'Commit' ? 'shared' : undefined}>
              <Plate k={k} x={i * step} y={0} z={0} {...tile} h={h} r={4} />
              <Name k={k} x={i * step + tile.w} y={tile.d}>
                {name}
              </Name>
            </g>
          ))}
        </g>
      )}
    </Figure>
  );
}

// ---- The same order in a deep market and in a thin one ----
function ThinMarketFigure() {
  const unit = 5; // World units per coin
  const row = { d: 11, step: 15 };
  const base = { w: 104, d: 5 * row.step + 7 };
  const apart = 98;
  const prices = [100, 101, 102, 103, 104];
  // Coins for sale at each price, and how many of them an order for 10 takes
  const markets = [
    { name: 'Deep', x: 0, y: apart, sizes: [14, 12, 13, 11, 14], taken: [10, 0, 0, 0, 0] },
    { name: 'Thin', x: apart, y: 0, sizes: [3, 3, 0, 6, 5], taken: [3, 3, 0, 4, 0] },
  ];

  return (
    <Figure
      label="Two order books with prices from 100 to 104. In the deep one, a blue order for 10 coins is filled at 100. In the thin one, the same order takes 3 coins at 100, 3 at 101 and 4 at 103"
      caption="The same order for 10 coins, in blue. A deep market fills it at one price. A thin one sends it looking for more."
      bounds={markets.map(({ x, y }) => ({ x, y, z: -14, ...base, h: 14 + 8 }))}
    >
      {(k) =>
        markets.map(({ name, x, y, sizes, taken }) => (
          <g key={name}>
            <Plate k={k} x={x} y={y} z={0} {...base} />
            {prices.map((price, i) => {
              const at = { x: x + 28, y: y + 6 + i * row.step };
              const used = taken[i] * unit;
              const left = (sizes[i] - taken[i]) * unit;
              return (
                <g key={price}>
                  <FlatText k={k} x={x + 6} y={at.y + 9} z={4}>
                    {String(price)}
                  </FlatText>
                  {used > 0 && (
                    <g className="shared">
                      <Plate k={k} {...at} z={4} w={used} d={row.d} h={4} r={2} />
                    </g>
                  )}
                  {left > 0 && (
                    <path
                      className="ui"
                      d={k.outline(
                        at.x + used + (used && 2),
                        at.y,
                        left - (used && 2),
                        row.d,
                        2,
                        4,
                      )}
                    />
                  )}
                </g>
              );
            })}
            <Name k={k} x={x + base.w} y={y + base.d}>
              {name}
            </Name>
          </g>
        ))
      }
    </Figure>
  );
}

// ---- Fields that leave the screen land on the product ----
function HiddenChoicesFigure() {
  const size = { w: 132, d: 72 };
  const lift = 56;
  const top = lift + 4;
  const field = { w: 56, d: 14 };
  const moved = [
    { text: 'Margin', x: 8, y: 30 },
    { text: 'Order', x: 68, y: 30 },
    { text: 'Limits', x: 8, y: 50 },
    { text: 'Leverage', x: 68, y: 50 },
  ];

  return (
    <Figure
      label="A screen with one field left and four dashed outlines where others used to be. The four fields sit in blue on a layer below, the product"
      caption="A choice that leaves the screen does not disappear. The product makes it instead."
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: top }]}
      width={318}
    >
      {(k) => (
        <>
          <Plate k={k} x={0} y={0} z={0} {...size} />
          {moved.map(({ text, x, y }) => (
            <g key={text} className="shared">
              <Plate k={k} x={x} y={y} z={4} {...field} h={4} r={3} />
              <FlatText k={k} x={x + 6} y={y + 10} z={8}>
                {text}
              </FlatText>
            </g>
          ))}
          <path
            className="guide"
            d={
              line(k, [1, size.d - 1, lift], [1, size.d - 1, 4]) +
              line(k, [size.w - 1, size.d - 1, lift], [size.w - 1, size.d - 1, 4]) +
              line(k, [size.w - 1, 1, lift], [size.w - 1, 1, 4])
            }
          />

          <Plate k={k} x={0} y={0} z={lift} {...size} />
          <Plate k={k} x={8} y={8} z={top} w={116} d={14} h={3} r={3} />
          <FlatText k={k} x={14} y={18} z={top + 3}>
            Amount
          </FlatText>
          {moved.map(({ text, x, y }) => (
            <path key={text} className="guide" d={k.outline(x, y, field.w, field.d, 3, top)} />
          ))}

          <Label at={k.iso(size.w, 0, lift + 2)} name="The screen" note="What you choose" />
          <Label at={k.iso(size.w, 0, 2)} name="The product" note="What it decides" />
        </>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const FUTURES_FIGURES = {
  WorstCaseFirstFigure,
  RoomToFallFigure,
  OneMomentFigure,
  CostOfMistakeFigure,
  ThinMarketFigure,
  HiddenChoicesFigure,
};
