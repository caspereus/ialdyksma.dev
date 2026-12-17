import { buildUrl } from 'cloudinary-build-url';
import Image from 'next/image';

import { cn } from '@/lib/utils';

export type CloudinaryImageProps = {
  alt: string;
  height: number;
  width: number;
  publicId: string;
  className?: string;
};

function CloudinaryImage(props: CloudinaryImageProps) {
  const { alt, height, width, publicId, className } = props;

  const url = buildUrl(publicId, {
    cloud: { cloudName: 'dq41ipmyc' },
  });

  return (
    <Image
      alt={alt}
      src={url}
      height={height}
      width={width}
      className={cn('rounded-lg', className)}
    />
  );
}

export default CloudinaryImage;
