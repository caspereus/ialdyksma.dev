import { readFile } from 'fs/promises';
import path from 'path';

import { ImageResponse } from 'next/og';
import { type NextRequest } from 'next/server';

import { getDrawing, HomeDrawing } from '@/components/og/drawings';
import { renderDrawing } from '@/components/og/render-drawing';
import { getBlogPosts, getCaseStudies } from '@/lib/posts';
import { SITE_AUTHOR, SITE_NAME } from '@/lib/site';

const SIZE = { width: 1200, height: 630 };
const COLORS = { background: '#f5f5f5', title: '#171717', text: '#404040' };

const readAsset = (file: string) => readFile(path.join(process.cwd(), 'public', 'assets', file));

type Card = { title: string; label: string; Drawing: () => React.ReactNode };

/** The card of the home page when there is no title. */
function findCard(title: string | null): Card | undefined {
  if (title === null) {
    return { title: SITE_AUTHOR, label: 'Software engineer', Drawing: HomeDrawing };
  }
  // Only titles published here, so nobody can put their own words on an image from this domain
  const post = getBlogPosts().find((entry) => entry.metadata.title === title);
  if (post) return { title, label: 'Writing', Drawing: getDrawing(post.slug) };

  const study = getCaseStudies().find((entry) => entry.metadata.title === title);
  if (study) {
    return {
      title,
      label: `Case study, ${study.metadata.company}`,
      Drawing: getDrawing(study.slug),
    };
  }
}

/** Short titles are set larger, and the longest one still fits beside the drawing. */
function getTitleSize(title: string) {
  if (title.length <= 16) return 108;
  if (title.length <= 34) return 76;
  return title.length <= 50 ? 66 : 55;
}

export async function GET(req: NextRequest) {
  const card = findCard(req.nextUrl.searchParams.get('title'));
  if (!card) {
    return new Response('Not found', { status: 404 });
  }
  const { title, label, Drawing } = card;
  const { captions, ...image } = renderDrawing(<Drawing />, {
    maxWidth: 600,
    maxHeight: 510,
    stroke: 2.75,
  });

  const [medium, semibold] = await Promise.all([
    readAsset('fonts/Geist-Medium.ttf'),
    readAsset('fonts/Geist-SemiBold.ttf'),
  ]);

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 44px 0 60px',
        backgroundColor: COLORS.background,
        fontFamily: 'Geist',
      }}
    >
      <div
        style={{
          width: 480,
          height: 510,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          fontSize: 30,
          color: COLORS.text,
        }}
      >
        <div>{label}</div>
        <div
          style={{
            fontSize: getTitleSize(title),
            letterSpacing: '-0.03em',
            lineHeight: 1.05,
            fontWeight: 600,
            color: COLORS.title,
            textWrap: 'balance',
          }}
        >
          {title}
        </div>
        <div>{SITE_NAME}</div>
      </div>
      <div style={{ width: 600, display: 'flex', justifyContent: 'center' }}>
        <div style={{ display: 'flex', position: 'relative' }}>
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img {...image} />
          {captions.map(({ text, x, y }) => (
            <div
              key={text}
              style={{
                position: 'absolute',
                left: x - 120,
                top: y + 8,
                width: 240,
                display: 'flex',
                justifyContent: 'center',
                fontSize: 32,
                color: COLORS.title,
              }}
            >
              {text}
            </div>
          ))}
        </div>
      </div>
    </div>,
    {
      ...SIZE,
      fonts: [
        { name: 'Geist', data: medium, weight: 500 },
        { name: 'Geist', data: semibold, weight: 600 },
      ],
    },
  );
}
