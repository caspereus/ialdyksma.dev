import { type ReactNode } from 'react';

import { handwriting } from '@/lib/fonts';
import { cn } from '@/lib/utils';

// Figures for the Pock case study: pen on paper, for an app about writing spending down. What is
// printed is black, and what someone wrote on it is the blue ink of the "New" mark.

const INK = 'stroke-blue-600 dark:stroke-blue-400';
const PEN = 'stroke-neutral-800 dark:stroke-neutral-200';

type SketchProps = {
  id: string; // For the filter, which has to be unique on the page
  label: string;
  caption: string;
  height: number;
  children: ReactNode;
};

/** A drawing 480 wide. Lines inside a `wobble` group come out a little unsteady, as by hand. */
function Sketch({ id, label, caption, height, children }: SketchProps) {
  return (
    <figure className="my-10">
      <svg
        role="img"
        aria-label={label}
        viewBox={`0 0 480 ${height}`}
        fill="none"
        strokeWidth="2.25"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="mx-auto h-auto w-full max-w-[30rem] overflow-visible"
      >
        <filter id={id} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.025" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="5" />
        </filter>
        {children}
      </svg>
      <figcaption className="mt-5 text-center text-sm text-neutral-600 dark:text-neutral-400">
        {caption}
      </figcaption>
    </figure>
  );
}

type NoteProps = { x: number; y: number; ink?: boolean; children: string };

/** A handwritten word or two. */
const Note = ({ x, y, ink, children }: NoteProps) => (
  <text
    x={x}
    y={y}
    fontSize="25"
    stroke="none"
    className={cn(
      handwriting.className,
      ink ? 'fill-blue-600 dark:fill-blue-400' : 'fill-neutral-800 dark:fill-neutral-200',
    )}
  >
    {children}
  </text>
);

// ---- Where the records go, and where they don't ----
function NoServerFigure() {
  return (
    <Sketch
      id="pock-no-server"
      label="A pen drawing. An arrow goes from a phone to a cloud labelled your iCloud. A second arrow, towards a server, is crossed out"
      caption="Records go from your phone to your own iCloud, and nowhere else"
      height={278}
    >
      <g filter="url(#pock-no-server)">
        <g className={PEN}>
          {/* Phone, with an amount and two lines on it */}
          <path d="M62 24h76q17 0 17 17v170q0 17-17 17h-76q-17 0-17-17v-170q0-17 17-17z" />
          <path d="M88 37h24" />
          <path d="M62 122h74M62 142h50M62 162h62" strokeOpacity="0.45" />
          {/* Cloud */}
          <path d="M318 104c-24 1-30-32-5-37c1-32 46-38 56-11c24-7 40 18 26 33c12 7 5 16-8 15z" />
          {/* Server */}
          <path d="M318 172h78v24h-78zM318 200h78v24h-78z" />
          <path d="M330 184h2M330 212h2M352 184h30M352 212h30" />
        </g>
        <g className={INK}>
          <path d="M178 96C212 72 252 66 290 74M278 63l13 11l-15 9" />
          <path d="M178 158C212 182 250 198 290 198" strokeDasharray="7 8" />
          <path d="M302 158L412 240M410 156L304 242" strokeWidth="3.5" />
        </g>
      </g>
      <Note x={65} y={94}>
        45.000
      </Note>
      <Note x={306} y={136} ink>
        your iCloud
      </Note>
      <Note x={320} y={266} ink>
        no server
      </Note>
    </Sketch>
  );
}

const PAPER = { left: 24, right: 224, top: 14, bottom: 322 };

/** The outline of a torn-off receipt: straight sides and a zigzag along the bottom. */
const paperPath = () => {
  const teeth = 20;
  const step = (PAPER.right - PAPER.left) / teeth;
  let d = `M${PAPER.left} ${PAPER.top}H${PAPER.right}V${PAPER.bottom}`;
  for (let i = 1; i <= teeth; i++) {
    d += `L${PAPER.right - i * step} ${PAPER.bottom - (i % 2) * 7}`;
  }
  return `${d}Z`;
};

// Widths of the bars and the gaps between them, in turn
const BARCODE = [
  3, 2, 1, 2, 4, 2, 1, 3, 2, 2, 1, 2, 3, 2, 4, 3, 1, 2, 2, 3, 1, 2, 4, 2, 1, 2, 3, 3, 2,
];

const barcodePath = (x: number, y: number, height: number, scale: number) => {
  let d = '';
  let at = x;
  BARCODE.forEach((width, i) => {
    if (i % 2 === 0) d += `M${at} ${y}h${width * scale}v${height}h${-width * scale}z`;
    at += width * scale;
  });
  return d;
};

// ---- A receipt, and what may be written next to it ----
function MarkedReceiptFigure() {
  const items = [
    { name: 'Kopi susu', price: '18.500', y: 122 },
    { name: 'Nasi goreng', price: '45.000', y: 146 },
  ];

  return (
    <Sketch
      id="pock-receipt"
      label="A printed receipt with notes in blue pen. The shop name has an arrow to a note saying Coffee shop, food. The total, 63.500, is circled, with the note: copy this. Beside it, the number 81.000 is crossed out with the note: not on the paper"
      caption="The model can suggest a name and a category. The amount has to be on the paper."
      height={340}
    >
      <g transform="rotate(-2.5 124 168)">
        <path
          d={paperPath()}
          fill="#fbf9f3"
          strokeWidth="1"
          className="stroke-neutral-300 dark:stroke-transparent"
        />
        <g fill="#262626" stroke="none" className="font-mono" fontSize="13">
          <text x="124" y="50" textAnchor="middle" fontSize="17" fontWeight="700">
            WARUNG PAGI
          </text>
          <text x="124" y="72" textAnchor="middle" fontSize="11">
            19/12/2026 08:14
          </text>
          {items.map(({ name, price, y }) => (
            <g key={name}>
              <text x="40" y={y}>
                {name}
              </text>
              <text x="208" y={y} textAnchor="end">
                {price}
              </text>
            </g>
          ))}
          <text x="40" y="200" fontSize="16" fontWeight="700">
            TOTAL
          </text>
          <text x="208" y="200" textAnchor="end" fontSize="16" fontWeight="700">
            63.500
          </text>
          <path d={barcodePath(58, 246, 34, 2)} />
        </g>
        <path d="M40 92H208M40 168H208" stroke="#262626" strokeWidth="1" strokeDasharray="4 4" />
      </g>

      <g filter="url(#pock-receipt)">
        {/* On the paper the ink keeps its dark blue in both themes */}
        <g className="stroke-blue-600">
          <path d="M60 58C92 63 150 60 188 53" />
          <path d="M140 186C158 174 214 172 219 190C222 208 160 212 141 203C132 198 136 188 148 183" />
        </g>
        <g className={INK}>
          <path d="M280 46C268 42 254 42 238 46M249 37l-12 9l13 8" />
          <path d="M284 176C270 178 256 182 238 188M249 178l-12 10l15 4" />
          <path d="M284 262C308 258 336 252 364 247" strokeWidth="2.5" />
        </g>
      </g>
      <Note x={290} y={50} ink>
        coffee shop?
      </Note>
      <Note x={290} y={76} ink>
        food &amp; drinks?
      </Note>
      <Note x={294} y={182} ink>
        copy this one
      </Note>
      <Note x={294} y={264} ink>
        81.000
      </Note>
      <Note x={294} y={296} ink>
        not on the paper
      </Note>
    </Sketch>
  );
}

// Used by name in the .mdx files
export const POCK_FIGURES = {
  NoServerFigure,
  MarkedReceiptFigure,
};
