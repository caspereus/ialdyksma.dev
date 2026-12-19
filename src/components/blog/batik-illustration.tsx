import { type ReactNode } from 'react';

// Figures for the plastic waste case study, drawn as batik: flat shapes in the dyes of Javanese
// cloth, filled with small dots. The pattern is kawung, four petals around a point.

const INDIGO = '#27427c';
const CREAM = '#f4e7c9';
const SOGA = '#b5692f'; // The brown of batik, from tree bark
const PLASTIC = '#8fc3d6';

const OUTLINE = 'stroke-neutral-400 dark:stroke-neutral-600';
const DEVICE = 'fill-neutral-800 dark:fill-neutral-200';

type FigureProps = { label: string; caption: string; height: number; children: ReactNode };

function Figure({ label, caption, height, children }: FigureProps) {
  return (
    <figure className="my-10">
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 480 ${height}`}
        className="mx-auto h-auto w-full max-w-[30rem]"
      >
        {children}
      </svg>
      <figcaption className="mt-5 text-center text-sm text-neutral-600 dark:text-neutral-400">
        {caption}
      </figcaption>
    </figure>
  );
}

const CELL = 44;

/** One repeat of kawung. Before it is printed, only its outline shows. */
function Kawung({ x, y, printed }: { x: number; y: number; printed: boolean }) {
  return (
    <g transform={`translate(${x + CELL / 2} ${y + CELL / 2})`}>
      {printed && (
        <rect x={-CELL / 2} y={-CELL / 2} width={CELL + 0.5} height={CELL + 0.5} fill={INDIGO} />
      )}
      {[45, 135, 225, 315].map((angle) => (
        <g key={angle} transform={`rotate(${angle})`}>
          <ellipse
            cx="15.5"
            rx="12.5"
            ry="7.5"
            fill={printed ? CREAM : 'none'}
            className={printed ? undefined : OUTLINE}
            strokeDasharray={printed ? undefined : '2 3'}
          />
          {printed && (
            <>
              <circle cx="11.5" r="1.8" fill={SOGA} />
              <circle cx="19" r="1.8" fill={SOGA} />
            </>
          )}
        </g>
      ))}
      {printed && (
        <path
          d="M0 -20.500l3 3l-3 3l-3-3zM0 14.500l3 3l-3 3l-3-3zM-17.5-3l3 3l-3 3l-3-3zM17.5-3l3 3l-3 3l-3-3z"
          fill={SOGA}
        />
      )}
    </g>
  );
}

// ---- Plastic goes in, batik comes out ----
function PlasticToBatikFigure() {
  const panel = { x: 184, y: 44, columns: 6, rows: 5 };
  // Printed from the bottom up, so that the head never covers finished work
  const done = { rows: 2, cells: 3 };
  const isPrinted = (column: number, row: number) => {
    const fromBottom = panel.rows - 1 - row;
    return fromBottom < done.rows || (fromBottom === done.rows && column < done.cells);
  };
  const width = panel.columns * CELL;
  const height = panel.rows * CELL;
  const tip = {
    x: panel.x + done.cells * CELL,
    y: panel.y + (panel.rows - done.rows - 0.5) * CELL,
  };

  return (
    <Figure
      label="A plastic bottle feeds a brown strand to a printing head. The head is halfway through a batik panel: the lower part is printed in indigo, cream and brown, and the upper part is still a dashed outline"
      caption="Plastic waste, printed as batik. The pattern here is kawung, one of the classics."
      height={290}
    >
      <clipPath id="batik-panel">
        <rect x={panel.x} y={panel.y} width={width} height={height} rx="6" />
      </clipPath>
      <g clipPath="url(#batik-panel)">
        {Array.from({ length: panel.rows }, (_, row) =>
          Array.from({ length: panel.columns }, (__, column) => (
            <Kawung
              key={`${column}-${row}`}
              x={panel.x + column * CELL}
              y={panel.y + row * CELL}
              printed={isPrinted(column, row)}
            />
          )),
        )}
      </g>
      <rect
        x={panel.x}
        y={panel.y}
        width={width}
        height={height}
        rx="6"
        fill="none"
        className={OUTLINE}
      />

      {/* The strand, from the bottle to the head */}
      <path
        d={`M74 92C74 22 130 12 200 14S${tip.x} 10 ${tip.x} ${tip.y - 50}`}
        fill="none"
        stroke={SOGA}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <g transform={`translate(${tip.x} ${tip.y})`} className={DEVICE}>
        <rect x="-20" y="-54" width="40" height="34" rx="5" />
        <path d="M-11-17h22l-8 14h-6z" />
        <circle cy="1" r="3.5" fill={SOGA} />
      </g>

      {/* The bottle, with dots like the filling of a batik motif */}
      <rect x="60" y="88" width="28" height="13" rx="3" fill={SOGA} />
      <path
        d="M63 104h22v10c0 12 23 16 23 38v10l-5 8l5 8v10l-5 8l5 8v42q0 12-12 12h-44q-12 0-12-12v-42l5-8l-5-8v-10l5-8l-5-8v-10c0-22 23-26 23-38z"
        fill={PLASTIC}
      />
      <path d="M45 178h58v26h-58z" fill={INDIGO} />
      {[54, 64, 74, 84, 94].map((x) => (
        <circle key={x} cx={x} cy="191" r="2.8" fill={CREAM} />
      ))}
      {[222, 233].map((y) =>
        [56, 68, 80, 92].map((x) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1.8" fill={CREAM} />
        )),
      )}
    </Figure>
  );
}

const PETALS = [0, 60, 120, 180, 240, 300];
const petal = 'M0 -8C-19 -22 -17 -50 0 -62C17 -50 19 -22 0 -8Z';

// ---- A photo on the phone becomes the motif ----
function PhotoToBatikFigure() {
  const tile = { x: 262, y: 22, size: 196 };
  const centre = tile.x + tile.size / 2;
  const teeth = Array.from({ length: 14 }, (_, i) => tile.x + i * 14);

  return (
    <Figure
      label="A phone shows a photo of a flower. Dots lead from it to a batik tile with the same flower, its petals filled with lines and dots"
      caption="Upload a picture, and it becomes the pattern"
      height={240}
    >
      {/* The phone, with a plain photo on it */}
      <rect x="34" y="10" width="122" height="220" rx="18" className={DEVICE} />
      <rect x="42" y="18" width="106" height="204" rx="11" fill={CREAM} />
      <clipPath id="batik-photo">
        <rect x="50" y="42" width="90" height="118" rx="6" />
      </clipPath>
      <g clipPath="url(#batik-photo)">
        <rect x="50" y="42" width="90" height="118" fill={PLASTIC} />
        <path d="M95 100C97 122 93 140 96 162" stroke="#4f7f55" strokeWidth="5" fill="none" />
        <path d="M50 146q22-9 45 0t45 0v16h-90z" fill="#6f9f6b" />
        <g transform="translate(95 90) scale(0.56)">
          {PETALS.map((angle) => (
            <path key={angle} d={petal} transform={`rotate(${angle})`} fill="#e0685a" />
          ))}
          <circle r="13" fill="#f0bd4f" />
        </g>
      </g>
      <rect x="62" y="176" width="66" height="26" rx="13" fill={INDIGO} />
      <path
        d="M95 195v-11M90 188.500l5-5l5 5"
        stroke={CREAM}
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />

      {[178, 193, 208, 223].map((x, i) => (
        <circle key={x} cx={x} cy="120" r={2.5 + i * 0.6} fill={SOGA} />
      ))}
      <path d="M234 110l11 10l-11 10z" fill={SOGA} />

      {/* The tile, with a row of teeth along two sides, as at the ends of a sarong */}
      <clipPath id="batik-tile">
        <rect x={tile.x} y={tile.y} width={tile.size} height={tile.size} rx="6" />
      </clipPath>
      <g clipPath="url(#batik-tile)">
        <rect x={tile.x} y={tile.y} width={tile.size} height={tile.size} fill={INDIGO} />
        {teeth.map((x) => (
          <g key={x} fill={SOGA}>
            <path d={`M${x} ${tile.y}h14l-7 17z`} />
            <path d={`M${x} ${tile.y + tile.size}h14l-7-17z`} />
          </g>
        ))}
        <g transform={`translate(${centre} 120)`}>
          {PETALS.map((angle) => (
            <g key={angle} transform={`rotate(${angle})`}>
              <path d={petal} fill={CREAM} />
              <path
                d="M0 -18V-50M-6 -24V-42M6 -24V-42"
                stroke={SOGA}
                strokeWidth="2"
                strokeLinecap="round"
              />
              {/* Dots between the petals */}
              <g transform="rotate(30)" fill={CREAM}>
                <circle cy="-36" r="2.6" />
                <circle cy="-47" r="2.6" />
                <circle cy="-58" r="2.6" />
              </g>
            </g>
          ))}
          <circle r="12" fill={SOGA} />
          {PETALS.map((angle) => (
            <circle key={angle} cy="-6.5" r="1.8" fill={CREAM} transform={`rotate(${angle})`} />
          ))}
          <circle r="1.8" fill={CREAM} />
        </g>
      </g>
    </Figure>
  );
}

// Used by name in the .mdx files
export const BATIK_FIGURES = {
  PlasticToBatikFigure,
  PhotoToBatikFigure,
};
