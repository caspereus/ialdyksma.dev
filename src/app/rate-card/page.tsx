import { SITE_URL } from '@/libs/config/site';
import { generateMetadata as createPageMetadata } from '@/libs/utils/metadata';
import { RateCardContent } from '@/modules/rates/RateCardContent';

export const metadata = createPageMetadata({
  title: 'Rate card | ialdyksma.dev',
  description: 'Private TikTok endorsement rate card from Aldy Kusuma.',
  alternates: {
    canonical: `${SITE_URL}/rate-card`,
  },
  openGraph: {
    title: 'Rate card',
    description: 'Private TikTok endorsement rate card from Aldy Kusuma.',
    url: `${SITE_URL}/rate-card`,
  },
  robots: {
    index: false,
    follow: false,
  },
});

export default function RateCardPage() {
  return <RateCardContent />;
}
