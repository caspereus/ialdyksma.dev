import { GeistPixelSquare } from 'geist/font/pixel/square';
import { GeistSans } from 'geist/font/sans';
import { Averia_Serif_Libre } from 'next/font/google';

export const geistSans = GeistSans;

// Company names beside their pixel logos
export const geistPixel = GeistPixelSquare;

export const averiaSerifLibre = Averia_Serif_Libre({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  style: ['normal', 'italic'],
  variable: '--font-averia-serif-libre',
});
