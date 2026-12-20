import Image from 'next/image';

import { block, floor, person, Scene } from '@/components/blog/story-illustration';
import { Figure, Label, Name } from '@/components/blog/universal-illustration';

// Figures for the post on building Ariva: two screenshots of the site, and two drawings.

type ScreenshotProps = { src: string; alt: string; caption: string };

function Screenshot({ src, alt, caption }: ScreenshotProps) {
  return (
    <figure className="my-10">
      <Image
        src={src}
        alt={alt}
        width={1600}
        height={1000}
        sizes="(max-width: 560px) 100vw, 512px"
        className="h-auto w-full rounded-lg border border-neutral-200 dark:border-neutral-800"
      />
      <figcaption className="mt-5 text-center text-sm text-neutral-600 dark:text-neutral-400">
        {caption}
      </figcaption>
    </figure>
  );
}

const ArivaHomeFigure = () => (
  <Screenshot
    src="/assets/images/ariva/home.jpg"
    alt="The Ariva home page. Under the headline is a practice question with a hint button, a countdown timer and a grid of question numbers"
    caption="Ariva in December 2026, with a practice question on the home page"
  />
);

const ArivaQuestionBankFigure = () => (
  <Screenshot
    src="/assets/images/ariva/bank-soal.jpg"
    alt="The Ariva question bank, split into TWK, TIU and TKP. The TWK section lists 30 questions in the SKD and a passing score of 65"
    caption="Each subtest has its own topics, question count and passing score"
  />
);

// ---- The same amount of work, divided differently ----
function CheapCodeFigure() {
  const size = { w: 40, d: 40 };
  const apart = 60;
  // Heights from the ground up: code, understanding, distribution
  const towers = [
    { name: 'Before', x: 0, y: apart, heights: [68, 7, 5] },
    { name: 'Now', x: apart, y: 0, heights: [6, 44, 30] },
  ];
  const now = towers[1];
  const middle = (layer: number) =>
    now.heights.slice(0, layer).reduce((sum, h) => sum + h, 0) + now.heights[layer] / 2;

  return (
    <Figure
      label="Two towers of the same height, each made of three layers. In the first, the blue layer for code is almost the whole tower. In the second, code is a thin layer at the bottom, and understanding and distribution fill the rest"
      caption="Code shrank and the rest grew (an illustration, not real numbers)"
      bounds={towers.map(({ x, y }) => ({ x, y, z: -14, ...size, h: 94 }))}
      width={318}
    >
      {(k) => (
        <>
          {towers.map(({ name, x, y, heights }) => (
            <g key={name}>
              <Scene
                k={k}
                items={heights.map((h, i) =>
                  block(
                    [x, y, heights.slice(0, i).reduce((sum, below) => sum + below, 0)],
                    [size.w, size.d, h],
                    i === 0 ? 'accent' : undefined,
                  ),
                )}
              />
              <Name k={k} x={x + size.w} y={y + size.d}>
                {name}
              </Name>
            </g>
          ))}
          <Label
            at={k.iso(now.x + size.w, now.y, middle(2))}
            name="Distribution"
            note="Getting it seen"
          />
          <Label
            at={k.iso(now.x + size.w, now.y, middle(1))}
            name="Understanding"
            note="Domain and users"
          />
          <Label at={k.iso(now.x + size.w, now.y, middle(0))} name="Code" note="The cheap part" />
        </>
      )}
    </Figure>
  );
}

// ---- The app is finished, and everyone walks past it ----
function UnseenAppFigure() {
  const ground = { w: 168, d: 64 };
  const screen = { x: 12, y: 12, w: 4, d: 34, h: 36 };
  const front = screen.x + screen.w;
  const row = (y: number, length: number, up: number): [number, number, number][] => [
    [front, y, up],
    [front, y - length, up],
    [front, y - length, up + 4],
    [front, y, up + 4],
  ];
  const titles = [
    { text: 'Ready to use', at: [14, 12, 36] },
    { text: 'Everyone else', at: [118, 14, 40] },
  ] as const;

  return (
    <Figure
      label="The builder stands next to a large blue screen and waves. On the other side of the floor, four people walk away without looking back"
      caption="A finished app does not bring its own users"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: 14, y: 12, z: 0, w: 1, d: 1, h: 58 },
        { x: 118, y: 14, z: 0, w: 1, d: 1, h: 62 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              floor(ground.w, ground.d),
              {
                ...block([screen.x, screen.y, 0], [screen.w, screen.d, screen.h], 'accent'),
                detail: (scene) => (
                  <g className="shared">
                    {[row(40, 22, 25), row(40, 14, 17), row(40, 18, 9)].map((corners, i) => (
                      <path key={i} className="mark" d={scene.face(corners)} />
                    ))}
                  </g>
                ),
              },
              ...person({ x: 50, y: 34, facing: 'x', arms: ['up', 'down'] }),
              ...person({ x: 106, y: 46, facing: 'x', walking: true, hair: 'long' }),
              ...person({ x: 118, y: 14, facing: 'x', walking: true }),
              ...person({ x: 130, y: 50, facing: 'x', walking: true, hair: 'curly' }),
              ...person({ x: 152, y: 18, facing: 'x', walking: true }),
            ]}
          />
          {titles.map(({ text, at }) => {
            const [x, y] = k.iso(...at);
            return (
              <text key={text} x={x} y={y - 12} textAnchor="middle">
                {text}
              </text>
            );
          })}
        </>
      )}
    </Figure>
  );
}

// Used by name in the .mdx files
export const ARIVA_FIGURES = {
  ArivaHomeFigure,
  ArivaQuestionBankFigure,
  CheapCodeFigure,
  UnseenAppFigure,
};
