import { line } from '@/components/blog/post-illustration';
import {
  Figure,
  FlatText,
  Guides,
  Label,
  Name,
  type Part,
  Phone,
  Plate,
  type Size,
} from '@/components/blog/universal-illustration';

// Figures for the post on images. The blue part is the image the section is about.

/** A blue picture: a sun over a hill. */
function Picture({ k, x, y, z, w, d }: Part & Size) {
  const top = z + 2;
  return (
    <g className="shared">
      <Plate k={k} x={x} y={y} z={z} w={w} d={d} h={2} r={2} />
      <path className="mark" d={k.ring('z', [x + w * 0.74, y + d * 0.28, top], d * 0.11)} />
      <path
        className="mark"
        d={k.face([
          [x + w * 0.12, y + d * 0.84, top],
          [x + w * 0.4, y + d * 0.36, top],
          [x + w * 0.58, y + d * 0.66, top],
          [x + w * 0.68, y + d * 0.54, top],
          [x + w * 0.88, y + d * 0.84, top],
        ])}
      />
    </g>
  );
}

// ---- A long page, of which the screen shows the top ----
function LazyLoadingFigure() {
  const page = { w: 68, d: 190 };
  const screen = { y: 4, d: 84 };
  const lift = 8;
  const card = { w: 27, d: 27 };
  const rows = [0, 1, 2, 3, 4];

  return (
    <Figure
      label="A long page of ten product photos with a phone screen over the top of it. The four photos inside the screen are loaded and the rest are empty outlines"
      caption="Only the photos on screen are downloaded. The rest wait."
      bounds={[
        { x: 0, y: 0, z: 0, ...page, h: 4 },
        { x: -4, y: screen.y - 4, z: lift, w: page.w + 8, d: screen.d + 8, h: 1 },
      ]}
      width={350}
    >
      {(k) => {
        const column = k.iso(page.w + 4, 0, 0)[0];
        return (
          <>
            <Plate k={k} x={0} y={0} z={0} {...page} />
            {rows.flatMap((row) =>
              [5, 36].map((x) => {
                const y = 10 + row * 36;
                return (
                  <g key={`${x}-${row}`}>
                    {row < 2 ? (
                      <Picture k={k} x={x} y={y} z={4} {...card} />
                    ) : (
                      <path className="guide" d={k.outline(x, y, card.w, card.d, 2, 4)} />
                    )}
                    <path className="ui" d={k.outline(x, y + 30, 16, 2.5, 1.2, 4)} />
                  </g>
                );
              }),
            )}
            {/* The phone's frame, open in the middle */}
            <path
              className="top"
              fillRule="evenodd"
              d={
                k.outline(-4, screen.y - 4, page.w + 8, screen.d + 8, 8, lift) +
                k.outline(0, screen.y, page.w, screen.d, 5, lift)
              }
            />
            <Label
              at={k.iso(page.w + 4, screen.y + 2, lift)}
              to={column}
              name="On screen"
              note="Loads now"
            />
            <Label
              at={k.iso(page.w, 136, 2)}
              to={column}
              name="Further down"
              note="Loads on scroll"
            />
          </>
        );
      }}
    </Figure>
  );
}

// ---- The first version of each browser that supports loading="lazy" ----
function LazySupportFigure() {
  const size = { w: 58, d: 42 };
  const apart = 52;
  const browsers = [
    { name: 'Chrome', since: '77+' },
    { name: 'Edge', since: '79+' },
    { name: 'Firefox', since: '75+' },
    { name: 'Safari', since: '15.4+' },
  ].map((browser, i) => ({ ...browser, x: i * apart, y: (3 - i) * apart }));

  return (
    <Figure
      label="Four browser windows with the first version that supports lazy loading: Chrome 77, Edge 79, Firefox 75 and Safari 15.4"
      caption="The first version of each browser that supports lazy images"
      bounds={browsers.map(({ x, y }) => ({ x, y, z: -20, ...size, h: 24 }))}
    >
      {(k) =>
        browsers.map(({ name, since, x, y }) => (
          <g key={name}>
            <Plate k={k} x={x} y={y} z={0} {...size} r={4} />
            {[6, 11, 16].map((dx) => (
              <path key={dx} className="etch" d={k.ring('z', [x + dx, y + 5.5, 4], 1.5)} />
            ))}
            <path className="etch" d={line(k, [x, y + 11, 4], [x + size.w, y + 11, 4])} />
            <text style={{ fontSize: 17 }} transform={k.onPlane('top', [x + 8, y + 32, 4])}>
              {since}
            </text>
            <Name k={k} x={x + size.w} y={y + size.d}>
              {name}
            </Name>
          </g>
        ))
      }
    </Figure>
  );
}

// ---- The same three requests, with the image waiting and not waiting ----
function PreloadFigure() {
  const size = { w: 182, d: 62 };
  const apart = 92;
  const lane = (i: number) => 4 + i * 19;
  const width = 72;
  const runs = [
    { title: 'Before', y: 0, image: 92 },
    { title: 'After', y: apart, image: 46 },
  ];

  return (
    <Figure
      label="Two request timelines, with the name of each file on its bar. Before, the image starts only after the script finishes. With preload, it starts at the same time as the script and is ready much sooner"
      caption="With preload, the image starts as soon as the HTML is read"
      bounds={[{ x: 0, y: 0, z: 0, w: size.w, d: apart + size.d, h: 18 }]}
      width={430}
    >
      {(k) =>
        runs.map(({ title, y, image }) => {
          const ready = image + width;
          const [tx, ty] = k.iso(0, y + size.d / 2, 0);
          return (
            <g key={title} transform="translate(48 0)">
              <Plate k={k} x={0} y={y} z={0} {...size} />
              <path className="guide" d={line(k, [ready, y + 2, 4], [ready, y + size.d - 2, 4])} />
              <Plate k={k} x={6} y={y + lane(0)} z={4} w={38} d={16} h={4} r={3} />
              <FlatText k={k} x={11} y={y + lane(0) + 11} z={8}>
                HTML
              </FlatText>
              <Plate k={k} x={46} y={y + lane(1)} z={4} w={44} d={16} h={4} r={3} />
              <FlatText k={k} x={51} y={y + lane(1) + 11} z={8}>
                Script
              </FlatText>
              <g className="shared">
                <Plate k={k} x={image} y={y + lane(2)} z={4} w={width} d={16} h={4} r={3} />
              </g>
              <FlatText k={k} x={image + 5} y={y + lane(2) + 11} z={8}>
                Image
              </FlatText>
              <FlatText k={k} x={ready - 30} y={y + lane(0) + 11} z={4}>
                Ready
              </FlatText>
              <text x={tx - 10} y={ty - 6} textAnchor="end">
                {title}
              </text>
            </g>
          );
        })
      }
    </Figure>
  );
}

// ---- File sizes, with heights to scale ----
function ImageFormatFigure() {
  const block = { w: 34, d: 34 };
  const full = 84;
  // WebP is 26% smaller than PNG, and 25 to 34% smaller than JPEG, drawn at the middle of the range
  const pairs = [
    { from: 'PNG', saved: '26% smaller', height: full * 0.74, at: 0 },
    { from: 'JPEG', saved: '25-34% smaller', height: full * 0.705, at: 116 },
  ];
  const place = (offset: number) => ({ x: offset, y: 162 - offset });

  return (
    <Figure
      label="Two pairs of blocks whose heights are file sizes. WebP is 26% smaller than PNG, and 25 to 34% smaller than JPEG"
      caption="File size at the same quality, heights to scale"
      bounds={[0, 46, 116, 162].map((offset) => ({
        ...place(offset),
        z: -38,
        ...block,
        h: 38 + full,
      }))}
      width={430}
    >
      {(k) => (
        <g transform="translate(25 0)">
          {pairs.map(({ from, saved, height, at }) => {
            const webp = place(at + 46);
            const [x, y] = k.iso(webp.x + block.w, webp.y + block.d, 0);
            return (
              <g key={from}>
                <Plate k={k} {...place(at)} z={0} {...block} h={full} r={4} />
                <Name k={k} x={place(at).x + block.w} y={place(at).y + block.d}>
                  {from}
                </Name>
                {/* What was saved, as an outline above the smaller block */}
                <Guides k={k} {...webp} {...block} from={full} to={height} />
                <path className="guide" d={k.outline(webp.x, webp.y, block.w, block.d, 4, full)} />
                <g className="shared">
                  <Plate k={k} {...webp} z={0} {...block} h={height} r={4} />
                </g>
                <Name k={k} x={webp.x + block.w} y={webp.y + block.d}>
                  WebP
                </Name>
                <text className="note" x={x} y={y + 38} textAnchor="middle">
                  {saved}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </Figure>
  );
}

// ---- An image that pushes the page down, and one that has a place waiting ----
function LayoutShiftFigure() {
  const size = { w: 54, d: 96 };
  const apart = 80;
  const image = { w: 44, d: 30 };
  const lift = 30;
  const left = { x: 0, y: apart };
  const right = { x: apart, y: 0 };

  return (
    <Figure
      label="Two phones. On the first, an image has loaded and pushed the text and button down, marked by an arrow. On the second, the image lands in a space already reserved for it and nothing moves"
      caption="Without dimensions the page jumps. With them, the space is already there."
      bounds={[
        { ...left, z: -20, ...size, h: 24 },
        { ...right, z: -20, ...size, h: 24 },
        { x: right.x + 5, y: right.y + 12, z: lift, ...image, h: 2 },
      ]}
      width={450}
    >
      {(k) => {
        const text = (x: number, y: number) =>
          [40, 34, 24].map((w, i) => (
            <path key={w} className="ui" d={k.outline(x + 5, y + i * 6, w, 3, 1.5, 4)} />
          ));
        return (
          <g transform="translate(15 0)">
            <Phone k={k} {...left} z={0} {...size} />
            <Picture k={k} x={left.x + 5} y={left.y + 12} z={4} {...image} />
            {text(left.x, left.y + 46)}
            <path className="lit" d={k.outline(left.x + 5, left.y + 66, 44, 10, 4, 4)} />
            {/* How far the image pushed everything below it */}
            <path
              className="bright"
              d={
                line(k, [left.x + 63, left.y + 12, 0], [left.x + 63, left.y + 46, 0]) +
                line(k, [left.x + 59, left.y + 41, 0], [left.x + 63, left.y + 46, 0]) +
                line(k, [left.x + 67, left.y + 41, 0], [left.x + 63, left.y + 46, 0])
              }
            />
            <Name k={k} x={left.x + size.w} y={left.y + size.d}>
              No dimensions
            </Name>

            <Phone k={k} {...right} z={0} {...size} />
            <path
              className="well"
              d={k.outline(right.x + 5, right.y + 12, image.w, image.d, 2, 4)}
            />
            {text(right.x, right.y + 46)}
            <path className="lit" d={k.outline(right.x + 5, right.y + 66, 44, 10, 4, 4)} />
            <Guides k={k} x={right.x + 5} y={right.y + 12} {...image} from={lift} to={4} />
            <Picture k={k} x={right.x + 5} y={right.y + 12} z={lift} {...image} />
            <Name k={k} x={right.x + size.w} y={right.y + size.d}>
              Dimensions set
            </Name>
          </g>
        );
      }}
    </Figure>
  );
}

// Used by name in the .mdx files
export const WEB_IMAGE_FIGURES = {
  LazyLoadingFigure,
  LazySupportFigure,
  PreloadFigure,
  ImageFormatFigure,
  LayoutShiftFigure,
};
