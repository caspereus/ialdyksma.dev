import { readFile } from 'fs/promises';
import path from 'path';

import { ImageResponse } from 'next/og';
import { type NextRequest } from 'next/server';

import { getBlogPosts, getCaseStudies } from '@/lib/posts';

const readAsset = (file: string) => readFile(path.join(process.cwd(), 'public', 'assets', file));

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const postTitle = searchParams.get('title');
  // Only titles published here, so nobody can put their own words on an image from this domain
  const isPublished = [...getBlogPosts(), ...getCaseStudies()].some(
    (entry) => entry.metadata.title === postTitle,
  );
  if (!isPublished) {
    return new Response('Not found', { status: 404 });
  }
  const [fontData, ogBgData] = await Promise.all([
    readAsset('fonts/Geist-SemiBold.otf'),
    readAsset('images/og-bg.png'),
  ]);

  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        justifyContent: 'center',
        padding: '0 84px',
        backgroundImage: `url(data:image/png;base64,${ogBgData.toString('base64')})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div
        style={{
          fontSize: 80,
          fontFamily: 'Geist',
          letterSpacing: '-0.02em',
          fontStyle: 'normal',
          color: '#FFFFFF',
          lineHeight: '1.2',
          whiteSpace: 'pre-wrap',
          maxWidth: '65%',
          display: '-webkit-box',
          WebkitLineClamp: 2,
          WebkitBoxOrient: 'vertical',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}
      >
        {postTitle}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [
        {
          name: 'Geist',
          data: fontData,
          style: 'normal',
        },
      ],
    },
  );
}
