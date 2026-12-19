import { GeistPixelSquare } from 'geist/font/pixel/square';
import { GeistSans } from 'geist/font/sans';
import { Averia_Serif_Libre, Caveat } from 'next/font/google';

export const geistSans = GeistSans;

// Company names beside their pixel logos
export const geistPixel = GeistPixelSquare;

export const averiaSerifLibre = Averia_Serif_Libre({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-averia-serif-libre',
});

// Notes in hand-drawn figures. Only loaded where one is shown
export const handwriting = Caveat({ subsets: ['latin'], weight: '600', preload: false });
