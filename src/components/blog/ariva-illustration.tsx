import Image from 'next/image';

import { Bar, FaceText, On, standingWindow, Tick } from '@/components/blog/objects';
import { block, floor, person, Scene } from '@/components/blog/story-illustration';
import { Figure, Name } from '@/components/blog/universal-illustration';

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
  const size = { w: 76, d: 46 };
  const apart = 82;
  // Heights from the ground up
  const towers = [
    { name: 'Before', x: 0, y: 62, heights: [62, 14, 14] },
    { name: 'Now', x: apart, y: 0, heights: [14, 44, 32] },
  ];
  const layers = ['Code', 'Understanding', 'Distribution'];

  return (
    <Figure
      label="Two towers of the same height, each made of the layers Code, Understanding and Distribution. Before, the blue layer for code is most of the tower. Now, code is a thin layer at the bottom, and understanding and distribution fill the rest"
      caption="Code shrank and the rest grew (an illustration, not real numbers)"
      bounds={towers.map(({ x, y }) => ({ x, y, z: -14, ...size, h: 104 }))}
      width={420}
    >
      {(k) => (
        <g transform="translate(30 0)">
          {towers.map(({ name, x, y, heights }) => (
            <g key={name}>
              <Scene
                k={k}
                items={heights.map((h, i) => {
                  const z = heights.slice(0, i).reduce((sum, below) => sum + below, 0);
                  return {
                    ...block([x, y, z], [size.w, size.d, h], i === 0 ? 'accent' : undefined),
                    detail: (scene) => (
                      <On k={scene} at={[x, y + size.d, z + h]}>
                        <FaceText x={size.w / 2} y={h / 2} size={h > 20 ? 11 : 9}>
                          {layers[i]}
                        </FaceText>
                      </On>
                    ),
                  };
                })}
              />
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

// ---- The app is finished, and everyone walks past it ----
function UnseenAppFigure() {
  const ground = { w: 176, d: 92 };
  const titles = [
    { text: 'Ready to use', at: [20, 16, 68] },
    { text: 'Everyone else', at: [166, 60, 42] },
  ] as const;

  return (
    <Figure
      label="A large app window shows a question with three answers, one of them ticked. Its builder stands next to it and waves. Four people walk past without looking at it"
      caption="A finished app does not bring its own users"
      bounds={[
        { x: 0, y: 0, z: -3, ...ground, h: 3 },
        { x: 20, y: 16, z: 0, w: 1, d: 1, h: 84 },
      ]}
    >
      {(k) => (
        <>
          <Scene
            k={k}
            items={[
              floor(ground.w, ground.d),
              standingWindow([10, 12, 0], [66, 64], () => (
                <>
                  <Bar x={6} y={6} w={46} />
                  <Bar x={6} y={13} w={32} />
                  {['A', 'B', 'C'].map((letter, i) => (
                    <g key={letter} className={i === 1 ? 'shared' : undefined}>
                      <path
                        className={i === 1 ? 'top' : 'well'}
                        d={`M6 ${21 + i * 11}h54v9h-54z`}
                      />
                      <FaceText x={12} y={25.5 + i * 11} size={7}>
                        {letter}
                      </FaceText>
                      <Bar
                        className={i === 1 ? 'mark' : 'ui'}
                        x={18}
                        y={24 + i * 11}
                        w={24}
                        h={3}
                      />
                      {i === 1 && <Tick x={53} y={25.5 + i * 11} size={3} />}
                    </g>
                  ))}
                </>
              )),
              ...person({ x: 94, y: 18, facing: 'y', arms: ['up', 'down'], shirt: 'accent' }),
              ...person({ x: 62, y: 70, facing: 'x', walking: true, hair: 'long' }),
              ...person({ x: 96, y: 76, facing: 'x', walking: true, hair: 'curly' }),
              ...person({ x: 130, y: 66, facing: 'x', walking: true }),
              ...person({ x: 166, y: 60, facing: 'x', walking: true, hair: 'curly' }),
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
