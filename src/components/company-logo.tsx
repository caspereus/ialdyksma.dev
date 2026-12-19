import { COMPANY_BRANDS } from '@/components/home/company-logos';
import { PixelLogo } from '@/components/home/pixel-logo';

/** The pixel logo of a company, or nothing if it has none. */
export function CompanyLogo({ name, className }: { name: string; className?: string }) {
  const brand = COMPANY_BRANDS[name];
  return brand ? <PixelLogo logo={brand.logo} className={className} /> : null;
}
