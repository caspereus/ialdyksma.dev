import { line, Solid } from '@/components/blog/post-illustration';
import {
  Figure,
  Guides,
  Label,
  type Part,
  Phone,
  Plate,
  type Size,
} from '@/components/blog/universal-illustration';

// Figures for the two ReCharge case studies, in the same style: the blue part is the one the
// story is about.

// ---- Two release tracks that fall out of step ----
function ReleaseGapFigure() {
  const step = 30;
  const tile = { w: 22, d: 22 };
  const track = { w: 6 * step + 4, d: 30 };
  const apart = 44;
  const tracks = [
    { name: 'Android', y: 0, shipped: [0, 1, 2, 3, 4, 5] },
    { name: 'iOS', y: apart, shipped: [0, 2] },
  ];

  return (
    <Figure
      label="Two release tracks. Android has all six releases. iOS has two, with four empty slots"
      caption="iOS kept falling behind (an illustration, not release data)"
      bounds={[{ x: 0, y: 0, z: 0, w: track.w, d: apart + track.d, h: 11 }]}
      width={420}
    >
      {(k) => (
        <g transform="translate(50 0)">
          {tracks.map(({ name, y, shipped }) => (
            <g key={name}>
              <Plate k={k} x={0} y={y} z={0} {...track} r={5} />
              {Array.from({ length: 6 }, (_, i) => {
                const spot = { x: 6 + i * step, y: y + 4 };
                return shipped.includes(i) ? (
                  <g key={i} className={name === 'iOS' ? 'shared' : undefined}>
                    <Plate k={k} {...spot} z={4} {...tile} h={6} r={4} />
                  </g>
                ) : (
                  <path key={i} className="guide" d={k.outline(spot.x, spot.y, 22, 22, 4, 4)} />
                );
              })}
              <text
                x={k.iso(0, y + track.d / 2, 0)[0] - 12}
                y={k.iso(0, y + track.d / 2, 0)[1] - 4}
                textAnchor="end"
              >
                {name}
              </text>
            </g>
          ))}
        </g>
      )}
    </Figure>
  );
}

// ---- Two phones over feature modules, over one codebase ----
function ModularAppFigure() {
  const size = { w: 108, d: 72 };
  const gap = 38;
  const cell = { w: 18, d: 14 };
  const corner = (z: number) => [size.w, 0, z] as const;

  return (
    <Figure
      label="An Android phone and an iPhone above a layer of feature modules, above one Flutter codebase"
      caption="One codebase, split into modules, behind both apps"
      bounds={[{ x: 0, y: 0, z: 0, ...size, h: 2 * gap + 4 }]}
      width={318}
    >
      {(k) => (
        <>
          <g className="shared">
            <Plate k={k} x={0} y={0} z={0} {...size} h={8} />
            <path className="mark" d={k.outline(10, 54, 40, 3, 1.5, 8)} />
            <path className="mark" d={k.outline(10, 61, 24, 3, 1.5, 8)} />
          </g>
          <Plate k={k} x={0} y={0} z={gap} {...size} />
          {[6, 30].map((y) => (
            <Plate key={y} k={k} x={84} y={y} z={gap + 4} {...cell} h={7} r={2} />
          ))}
          {[6, 32, 58, 84].map((x) => (
            <Plate key={x} k={k} x={x} y={53} z={gap + 4} {...cell} h={7} r={2} />
          ))}
          {[8, 62].map((x) => {
            const top = 2 * gap + 4;
            return (
              <g key={x}>
                <Phone k={k} x={x} y={2} z={2 * gap} w={38} d={68} />
                {/* A map with a station on it, then the scan button */}
                <path className="ui" d={k.outline(x + 5, 12, 28, 34, 2, top)} />
                <path
                  className="etch"
                  d={
                    line(k, [x + 5, 24, top], [x + 33, 33, top]) +
                    line(k, [x + 14, 12, top], [x + 20, 46, top])
                  }
                />
                <path className="lit" d={k.ring('z', [x + 22, 28, top], 2.5)} />
                <path className="lit" d={k.outline(x + 9, 52, 20, 7, 3.5, top)} />
              </g>
            );
          })}
          <Label at={k.iso(...corner(2 * gap + 2))} name="Both apps" note="Android, iOS" />
          <Label at={k.iso(...corner(gap + 2))} name="Modules" note="One per feature" />
          <Label at={k.iso(...corner(4))} name="Flutter" note="One codebase" />
        </>
      )}
    </Figure>
  );
}

const MACHINE = { w: 24, d: 20, h: 46 };

/** A vending machine: a screen and a tray on its front. `updated` gives it the new, blue screen. */
function Machine({ k, x, y, updated }: Omit<Part, 'z'> & { updated?: boolean }) {
  const front = y + MACHINE.d;
  const onFront = (x0: number, x1: number, z0: number, z1: number) =>
    k.face([
      [x + x0, front, z1],
      [x + x1, front, z1],
      [x + x1, front, z0],
      [x + x0, front, z0],
    ]);
  return (
    <>
      <Solid faces={k.slab({ x, y, z: 0, ...MACHINE })} />
      <path className={updated ? 'lit' : 'top'} d={onFront(4, 20, 22, 41)} />
      <path className="etch" d={onFront(4, 20, 6, 14)} />
      <path className="etch" d={line(k, [x + 4, front, 18], [x + 12, front, 18])} />
    </>
  );
}

// ---- One person, one machine at a time ----
function ManualUpdateFigure() {
  const [across, down] = [56, 42];
  const spots = [0, 1, 2, 3].map((i) => ({ x: i * across, y: (3 - i) * down }));
  const stops = spots.map(({ x, y }) => [x + MACHINE.w / 2, y + MACHINE.d + 12]);
  // The route runs along the ground past the front of each machine, with square turns
  const corners = stops.slice(1).map(([x], i) => [x, stops[i][1]]);
  const route = stops.flatMap((stop, i) => (corners[i] ? [stop, corners[i]] : [stop]));

  return (
    <Figure
      label="Four vending machines far apart, joined by a winding route. Only the first one has the new screen"
      caption="Before: one trip, one machine, one APK at a time"
      bounds={[
        ...spots.map((spot) => ({ ...spot, z: 0, ...MACHINE })),
        ...route.map(([x, y]) => ({ x: x - 3, y: y - 3, z: 0, w: 6, d: 6, h: 0 })),
      ]}
      width={440}
    >
      {(k) => (
        <g transform="translate(20 0)">
          <path
            className="guide"
            d={k.pathOf(
              route.map(([x, y]) => k.iso(x, y, 0)),
              false,
            )}
          />
          {spots.map(({ x, y }) => (
            <Machine key={x} k={k} x={x} y={y} updated={x === 0} />
          ))}
          {stops.map(([x, y]) => (
            <path key={x} className="lit" d={k.ring('z', [x, y, 0], 2.5)} />
          ))}
        </g>
      )}
    </Figure>
  );
}

/** A tablet-sized app screen lying flat. */
const AppPlate = ({ k, x, y, z, w, d }: Part & Size) => (
  <Plate k={k} x={x} y={y} z={z} w={w} d={d} r={4} />
);

// ---- The screen app lifts out, while everything else stays ----
function TwoAppsFigure() {
  const size = { w: 124, d: 66 };
  const gap = 34;
  const lift = 2 * gap + 34;
  const screen = { x: 4, y: 4, w: 64, d: 58 };
  const updater = { x: 78, y: 4, w: 42, d: 58 };
  const top = 2 * gap + 4;

  return (
    <Figure
      label="The interface app lifted out of its slot beside the updater app, both above the SDK and the machine hardware"
      caption="Only the interface is replaced. The updater, the SDK and the hardware stay put."
      bounds={[
        { x: 0, y: 0, z: 0, ...size, h: 2 * gap + 4 },
        { ...screen, z: lift, h: 4 },
      ]}
      width={318}
    >
      {(k) => {
        const column = k.iso(size.w, 0, 0)[0];
        return (
          <>
            {/* Hardware: motors and a board */}
            <Plate k={k} x={0} y={0} z={0} {...size} />
            {[14, 32, 50, 68].map((x) => (
              <g key={x}>
                <Solid faces={k.cylinder({ x, y: 54, z: 4, radius: 6, h: 8 })} />
                <path className="etch" d={k.ring('z', [x, 54, 12], 2.5)} />
              </g>
            ))}
            <Plate k={k} x={102} y={8} z={4} w={16} d={22} h={3} r={1} />
            <path className="etch" d={k.outline(106, 14, 8, 10, 1, 7)} />
            <Plate k={k} x={86} y={48} z={4} w={32} d={12} h={5} r={2} />

            {/* SDK: a row of connectors */}
            <Plate k={k} x={0} y={0} z={gap} {...size} />
            {Array.from({ length: 8 }, (_, i) => (
              <path key={i} className="well" d={k.outline(8 + i * 14, 50, 9, 9, 4.5, gap + 4)} />
            ))}
            {[8, 22, 36].map((y) => (
              <path key={y} className="well" d={k.outline(107, y, 9, 9, 4.5, gap + 4)} />
            ))}

            {/* The device: an empty slot, and the updater */}
            <Plate k={k} x={0} y={0} z={2 * gap} {...size} />
            <path className="well" d={k.outline(screen.x, screen.y, screen.w, screen.d, 4, top)} />
            <path
              className="etch"
              d={k.outline(updater.x, updater.y, updater.w, updater.d, 4, top)}
            />
            <path className="edges" d={k.ring('z', [99, 33, top], 11)} />
            <path
              className="bright"
              d={
                line(k, [99, 39, top], [99, 27, top]) +
                line(k, [95, 31, top], [99, 27, top]) +
                line(k, [103, 31, top], [99, 27, top])
              }
            />

            <Guides
              k={k}
              x={screen.x}
              y={screen.y}
              w={screen.w}
              d={screen.d}
              from={lift}
              to={top}
            />
            <g className="shared">
              <AppPlate k={k} {...screen} z={lift} />
              <path className="mark" d={k.outline(10, 10, 52, 18, 2, lift + 4)} />
              {[10, 28, 46].map((x) => (
                <path key={x} className="mark" d={k.outline(x, 33, 16, 14, 2, lift + 4)} />
              ))}
              <path className="mark" d={k.outline(22, 52, 28, 5, 2.5, lift + 4)} />
            </g>

            <Label
              at={k.iso(screen.x + screen.w, screen.y, lift + 2)}
              to={column}
              name="Interface app"
              note="Changes often"
            />
            <Label at={k.iso(size.w, 0, 2 * gap + 2)} name="Updater app" note="Stays in place" />
            <Label at={k.iso(size.w, 0, gap + 2)} name="Android SDK" note="Machine control" />
            <Label at={k.iso(size.w, 0, 2)} name="Machine" note="Hardware" />
          </>
        );
      }}
    </Figure>
  );
}

// ---- One hub, every machine ----
function FleetFigure() {
  const [columns, rows] = [4, 3];
  const [across, down] = [40, 56];
  const start = 74;
  const hub = { x: -44, y: 58, w: 40, d: 40 };
  const trunk = 58;
  const front = (row: number) => row * down + MACHINE.d + 10;
  const last = start + (columns - 1) * across + MACHINE.w / 2;

  return (
    <Figure
      label="One hub connected by lines to twelve vending machines, all showing the same new screen"
      caption="After: updates go out to every machine, and telemetry comes back"
      bounds={[
        { ...hub, z: 0, h: 14 },
        {
          x: start,
          y: 0,
          z: 0,
          w: (columns - 1) * across + MACHINE.w,
          d: front(rows - 1),
          h: MACHINE.h,
        },
      ]}
    >
      {(k) => (
        <>
          <path
            className="edges"
            d={
              line(k, [hub.x + hub.w, 78, 0], [trunk, 78, 0]) +
              line(k, [trunk, front(0), 0], [trunk, front(rows - 1), 0]) +
              Array.from({ length: rows }, (_, row) =>
                line(k, [trunk, front(row), 0], [last, front(row), 0]),
              ).join('')
            }
          />
          <g className="shared">
            <Plate k={k} {...hub} z={0} h={10} r={8} />
            <path className="mark" d={k.ring('z', [hub.x + 20, 78, 10], 8)} />
          </g>
          {Array.from({ length: rows }, (_, row) =>
            Array.from({ length: columns }, (_, column) => {
              const x = start + column * across;
              return (
                <g key={`${row}-${column}`}>
                  <path
                    className="edges"
                    d={line(
                      k,
                      [x + MACHINE.w / 2, row * down + MACHINE.d, 0],
                      [x + MACHINE.w / 2, front(row), 0],
                    )}
                  />
                  <path className="lit" d={k.ring('z', [x + MACHINE.w / 2, front(row), 0], 1.8)} />
                  <Machine k={k} x={x} y={row * down} updated />
                </g>
              );
            }),
          )}
        </>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const RECHARGE_FIGURES = {
  ReleaseGapFigure,
  ModularAppFigure,
  ManualUpdateFigure,
  TwoAppsFigure,
  FleetFigure,
};
