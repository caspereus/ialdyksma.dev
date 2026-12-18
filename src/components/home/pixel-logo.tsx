import { type ReactNode } from 'react';

import { type PixelArt } from '@/components/home/pixel-art';

type PixelLogoProps = {
  logo: PixelArt;
  className?: string;
  children?: ReactNode; // Drawn on top, in units of a pixel
};

/** A company's logo, or another picture, as 3D pixel art. Size it with a class; it keeps its proportions. */
export function PixelLogo({ logo, className, children }: PixelLogoProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${logo.width} ${logo.height}`}
      // A thin line around every face, so that the cubes stay apart
      stroke="#000"
      strokeOpacity={0.16}
      strokeWidth={0.1}
      strokeLinejoin="round"
      className={className}
    >
      {logo.faces.map((face, index) => (
        <path key={index} fill={face.fill} d={face.d} />
      ))}
      {children}
    </svg>
  );
}
