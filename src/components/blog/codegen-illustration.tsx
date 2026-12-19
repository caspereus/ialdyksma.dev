import {
  Figure,
  Label,
  Name,
  type Part,
  Phone,
  Plate,
  type Size,
} from '@/components/blog/universal-illustration';

// Figures for the Figma codegen case study, in the same style: the dark part is the one the
// story is about.

/** A fill partway between the surface and the ink, standing in for a brand colour. */
const tint = (ink: number) => ({
  fill: `color-mix(in srgb, var(--surface), var(--ink) ${ink}%)`,
  stroke: 'none',
});

// ---- A changed colour that reaches only one of three copies ----
function ManualSyncFigure() {
  const size = { w: 56, d: 70 };
  const apart = 68;
  const changed = 2;
  const sheets = [
    { name: 'Figma', current: true },
    { name: 'Brand A', current: true },
    { name: 'Brand B', current: false },
  ].map((sheet, i) => ({ ...sheet, x: i * apart, y: (2 - i) * apart }));

  return (
    <Figure
      label="A Figma sheet and two brand sheets listing the same colours. One changed colour has reached Brand A, and is still missing from Brand B"
      caption="Before: a color changes in Figma, and someone copies it into each brand"
      bounds={sheets.map(({ x, y }) => ({ x, y, z: -20, ...size, h: 28 }))}
    >
      {(k) =>
        sheets.map(({ name, current, x, y }) => (
          <g key={name}>
            <Plate k={k} x={x} y={y} z={0} {...size} r={4} />
            {[0, 1, 2, 3].map((row) => {
              const top = y + 6 + row * 15.5;
              const isChanged = row === changed;
              return (
                <g key={row}>
                  {isChanged && !current ? (
                    <path className="guide" d={k.outline(x + 6, top, 12, 12, 3, 4)} />
                  ) : (
                    <g className={isChanged ? 'shared' : undefined}>
                      <Plate k={k} x={x + 6} y={top} z={4} w={12} d={12} h={4} r={3} />
                    </g>
                  )}
                  <path
                    className="ui"
                    d={k.outline(x + 24, top + 4, [26, 19, 24, 15][row], 4, 2, 4)}
                  />
                </g>
              );
            })}
            <Name k={k} x={x + size.w} y={y + size.d}>
              {name}
            </Name>
          </g>
        ))
      }
    </Figure>
  );
}

/** The Figma layer: a palette, a type sample and a component, as a designer lays them out. */
function Canvas({ k, x, y, z, w, d }: Part & Size) {
  const top = z + 4;
  return (
    <>
      <Plate k={k} x={x} y={y} z={z} w={w} d={d} />
      {[12, 28, 48, 72].map((ink, i) => (
        <path key={ink} style={tint(ink)} d={k.outline(x + 8 + i * 13, y + 8, 10, 10, 2, top)} />
      ))}
      <text style={{ fontSize: 22 }} transform={k.onPlane('top', [x + 8, y + 44, top])}>
        Aa
      </text>
      <path className="ui" d={k.outline(x + 8, y + 51, 34, 3, 1.5, top)} />
      <path className="ui" d={k.outline(x + 8, y + 57, 22, 3, 1.5, top)} />
      {/* A selected component, with the handles Figma puts on its corners */}
      <path className="ui" d={k.outline(x + 68, y + 12, 38, 42, 4, top)} />
      <path className="lit" d={k.outline(x + 73, y + 41, 28, 8, 4, top)} />
      <path className="edges" d={k.quad(x + 65, y + 9, 44, 48, top)} />
      {[
        [65, 9],
        [109, 9],
        [65, 57],
        [109, 57],
      ].map(([dx, dy]) => (
        <path
          key={`${dx}-${dy}`}
          className="top"
          d={k.quad(x + dx - 1.8, y + dy - 1.8, 3.6, 3.6, top)}
        />
      ))}
    </>
  );
}

// ---- Figma in, TypeScript out ----
function CodegenFigure() {
  const size = { w: 118, d: 66 };
  const gap = 40;

  return (
    <Figure
      label="A Figma canvas above a dark codegen layer, above a layer of generated TypeScript"
      caption="After: the styling comes out of Figma as code"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 2 * gap + 4 }]}
      width={318}
    >
      {(k) => (
        <>
          <Plate k={k} x={0} y={0} z={0} {...size} />
          {/* Lines of code, each starting with the colour it names */}
          {[45, 55].map((y, row) =>
            [8, 44, 80].map((x, column) => {
              const i = row * 3 + column;
              return (
                <g key={i}>
                  <path style={tint([72, 48, 28, 12, 72, 48][i])} d={k.outline(x, y, 6, 6, 1, 4)} />
                  <path
                    className="ui"
                    d={k.outline(x + 9, y + 1.5, [22, 16, 20, 18, 22, 13][i], 3, 1.5, 4)}
                  />
                </g>
              );
            }),
          )}
          {[8, 17, 26].map((y) => (
            <path key={y} className="ui" d={k.outline(92, y, 18, 3, 1.5, 4)} />
          ))}

          <g className="shared">
            <Plate k={k} x={0} y={0} z={gap} {...size} />
            <text
              style={{ fontSize: 15, fill: 'var(--surface)' }}
              transform={k.onPlane('top', [9, 58, gap + 4])}
            >
              {'{ codegen }'}
            </text>
          </g>

          <Canvas k={k} x={0} y={0} z={2 * gap} {...size} />

          <Label at={k.iso(size.w, 0, 2 * gap + 2)} name="Figma" note="Source of truth" />
          <Label at={k.iso(size.w, 0, gap + 2)} name="Codegen" note="Pulls the styling" />
          <Label at={k.iso(size.w, 0, 2)} name="TypeScript" note="Typed values" />
        </>
      )}
    </Figure>
  );
}

// ---- The same screen in each brand's own styling ----
function BrandThemesFigure() {
  const size = { w: 46, d: 84 };
  const apart = 68;
  const brands = [
    { ink: 88, corner: 1 },
    { ink: 52, corner: 4 },
    { ink: 24, corner: 7 },
  ];

  return (
    <Figure
      label="Three phones with the same layout. Each has its own accent tone and corner shape"
      caption="The same components, with each brand's own colors and shapes"
      bounds={brands.map((_, i) => ({ x: i * apart, y: (2 - i) * apart, z: 0, ...size, h: 7 }))}
    >
      {(k) =>
        brands.map(({ ink, corner }, i) => {
          const [x, y] = [i * apart, (2 - i) * apart];
          const accent = tint(ink);
          return (
            <g key={ink}>
              <Phone k={k} x={x} y={y} z={0} {...size} />
              {/* Banner */}
              <path style={accent} d={k.outline(x + 5, y + 11, 36, 20, corner, 4)} />
              <path style={tint(0)} d={k.outline(x + 9, y + 16, 18, 3, 1.5, 4)} />
              <path style={tint(0)} d={k.outline(x + 9, y + 22, 11, 3, 1.5, 4)} />
              {/* Two cards */}
              {[5, 24].map((dx) => (
                <g key={dx}>
                  <path className="ui" d={k.outline(x + dx, y + 35, 17, 20, corner, 4)} />
                  <path style={accent} d={k.ring('z', [x + dx + 8.5, y + 43, 4], 3.5)} />
                </g>
              ))}
              {/* Text, then the button */}
              <path className="ui" d={k.outline(x + 5, y + 59, 28, 3, 1.5, 4)} />
              <path style={accent} d={k.outline(x + 5, y + 66, 36, 10, Math.min(corner, 5), 4)} />
            </g>
          );
        })
      }
    </Figure>
  );
}

// Used by name in the .mdx files
export const CODEGEN_FIGURES = {
  ManualSyncFigure,
  CodegenFigure,
  BrandThemesFigure,
};
