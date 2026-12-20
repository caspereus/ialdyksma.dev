import { Figure, Guides, Name, Phone, Plate } from '@/components/blog/universal-illustration';

// Figures for the Ruangguru code push case study, in the same style: the blue part is the one the
// story is about.

// ---- One bundle replaced, the others left alone ----
function MultiBundleFigure() {
  const size = { w: 84, d: 122 };
  const tile = { w: 34, d: 28 };
  const lift = 46;
  const slots = [0, 1, 2, 3, 4, 5].map((i) => ({
    x: 6 + (i % 2) * 38,
    y: 14 + Math.floor(i / 2) * 33,
  }));
  const updated = 3;
  const target = slots[updated];

  return (
    <Figure
      label="A phone holding six bundles. One blue bundle is lowered into its place while the other five stay where they are"
      caption="Each bundle updates on its own. The others are not touched."
      bounds={[
        { x: 0, y: 0, z: 0, ...size, h: 10 },
        { ...target, z: lift, ...tile, h: 6 },
      ]}
      width={360}
    >
      {(k) => (
        <g transform="translate(60 0)">
          <Phone k={k} x={0} y={0} z={0} {...size} />
          {slots.map(({ x, y }, i) =>
            i === updated ? (
              <path key={i} className="well" d={k.outline(x, y, tile.w, tile.d, 3, 4)} />
            ) : (
              <g key={i}>
                <Plate k={k} x={x} y={y} z={4} {...tile} h={6} r={3} />
                <path className="ui" d={k.outline(x + 6, y + 7, 22, 4, 2, 10)} />
                <path className="ui" d={k.outline(x + 6, y + 15, 14, 4, 2, 10)} />
              </g>
            ),
          )}
          <Guides k={k} {...target} {...tile} from={lift} to={4} />
          <g className="shared">
            <Plate k={k} {...target} z={lift} {...tile} h={6} r={3} />
            <path className="mark" d={k.outline(target.x + 6, target.y + 7, 22, 4, 2, lift + 6)} />
            <path className="mark" d={k.outline(target.x + 6, target.y + 15, 14, 4, 2, lift + 6)} />
          </g>
        </g>
      )}
    </Figure>
  );
}

// ---- Old versions leave an empty place, the last few stay ----
function ShortHistoryFigure() {
  const tile = { w: 24, d: 56 };
  const step = 34;
  const releases = ['Deleted', '', '', 'Kept', '', 'Live'];
  const deleted = 3;
  const live = releases.length - 1;

  return (
    <Figure
      label="Six releases in a row. The three oldest are empty outlines, two recent ones are kept, and the newest, in blue, is live"
      caption="Only the last few versions stay, and a rollback picks from those"
      // Room below for the names
      bounds={[{ x: 0, y: 0, z: -24, w: live * step + tile.w, d: tile.d, h: 34 }]}
      width={400}
    >
      {(k) => (
        <g transform="translate(50 0)">
          {releases.map((name, i) => {
            const x = i * step;
            const marks = [12, 22, 32].map((y, row) =>
              k.outline(x + 6, y, row === 2 ? 7 : 12, 4, 2, 10),
            );
            return (
              <g key={i} className={i === live ? 'shared' : undefined}>
                {i < deleted ? (
                  <path className="guide" d={k.outline(x, 0, tile.w, tile.d, 3, 0)} />
                ) : (
                  <>
                    <Plate k={k} x={x} y={0} z={0} {...tile} h={10} r={3} />
                    <path className={i === live ? 'mark' : 'ui'} d={marks.join('')} />
                  </>
                )}
                {name && (
                  <Name k={k} x={x + tile.w / 2} y={tile.d + 12}>
                    {name}
                  </Name>
                )}
              </g>
            );
          })}
        </g>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const CODE_PUSH_FIGURES = {
  MultiBundleFigure,
  ShortHistoryFigure,
};
