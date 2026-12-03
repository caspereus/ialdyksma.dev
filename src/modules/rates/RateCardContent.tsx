'use client';

import Link from 'next/link';
import { type ReactNode, useState } from 'react';

import { cn } from '@/libs/utils/utils';

type Locale = 'en' | 'id';

const bodyClassName = 'text-[15px] leading-[1.75] text-neutral-400 sm:text-base';
const headingClassName = 'text-[15px] font-normal leading-[1.75] text-neutral-200 sm:text-base';

type RateItem = {
  name: string;
  price: string;
  detail: string;
};

const rates: Record<Locale, RateItem[]> = {
  en: [
    {
      name: 'Product mention',
      price: 'from Rp 400.000',
      detail: 'Short paid mention in a regular TikTok post.',
    },
    {
      name: 'Review',
      price: 'from Rp 650.000',
      detail: 'Honest review with clear paid partnership disclosure.',
    },
    {
      name: 'Demo or tutorial',
      price: 'from Rp 900.000',
      detail: 'Hands on walkthrough of how the product works.',
    },
    {
      name: 'Campaign series',
      price: 'from Rp 2.000.000',
      detail: 'Three posts across a launch window. Extra posts quoted separately.',
    },
    {
      name: 'Usage rights add on',
      price: 'from +50% of base',
      detail: 'Paid ads, whitelisting, or longer usage beyond 90 days.',
    },
  ],
  id: [
    {
      name: 'Product mention',
      price: 'from Rp 400.000',
      detail: 'Mention berbayar singkat di TikTok post biasa.',
    },
    {
      name: 'Review',
      price: 'from Rp 650.000',
      detail: 'Review jujur plus disclosure paid partnership yang jelas.',
    },
    {
      name: 'Demo or tutorial',
      price: 'from Rp 900.000',
      detail: 'Walkthrough langsung cara productnya dipakai.',
    },
    {
      name: 'Campaign series',
      price: 'from Rp 2.000.000',
      detail: 'Tiga post di launch window. Post tambahan di quote terpisah.',
    },
    {
      name: 'Usage rights add on',
      price: 'from +50% of base',
      detail: 'Paid ads, whitelisting, atau usage lebih lama dari 90 hari.',
    },
  ],
};

const notes: Record<Locale, string[]> = {
  en: [
    'Audience snapshot: ~8k followers, 1.1M likes, posts often land in the mid thousands to tens of thousands of views, with occasional larger hits.',
    'Tech and build in public niche. Best fit for developer tools, productivity, and product launches that want an engineer voice.',
    'Rates sit in the nano to low micro band. Engagement and niche fit are the premium, not follower count alone.',
    'Usually 100% upfront before filming or scheduling the post.',
    'Reach and engagement are not guaranteed.',
    'Final quote depends on brief, posting window, and revision needs.',
  ],
  id: [
    'Audience snapshot: ~8k followers, 1.1M likes, post biasanya masuk ribuan sampai puluhan ribu views, kadang ada hit yang lebih besar.',
    'Niche tech dan build in public. Cocok buat developer tools, productivity, dan product launch yang mau suara engineer.',
    'Rate di band nano sampai low micro. Premiumnya dari engagement dan niche, bukan follower count doang.',
    'Biasanya 100% upfront sebelum filming atau schedule post.',
    'Reach dan engagement tidak di guarantee.',
    'Final quote tergantung brief, posting window, dan kebutuhan revision.',
  ],
};

const localeTabs: { id: Locale; label: string }[] = [
  { id: 'en', label: 'English' },
  { id: 'id', label: 'Bahasa' },
];

function TextLink({
  href,
  children,
  external,
}: {
  href: string;
  children: ReactNode;
  external?: boolean;
}) {
  const className =
    'text-neutral-200 underline decoration-neutral-200 underline-offset-[5px] transition-colors hover:text-white hover:decoration-white';

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function RateCardContent() {
  const [locale, setLocale] = useState<Locale>('en');
  const items = rates[locale];

  return (
    <div className="mx-auto min-h-screen max-w-[35rem] px-6 pt-16 pb-10 sm:pt-24 md:pt-28">
      <p className="mb-4 text-[15px] leading-[1.75] text-neutral-500 sm:text-base">
        <TextLink href="/">Home</TextLink>
      </p>

      <h1 className="mb-2 text-xl font-normal leading-snug tracking-tight text-white sm:text-2xl">
        Rate card
      </h1>
      <p className={`${bodyClassName} mb-8`}>TikTok endorsement</p>

      <div role="tablist" aria-label="Choose language" className="mb-12 flex gap-6">
        {localeTabs.map((tab) => {
          const selected = locale === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              id={`rate-locale-tab-${tab.id}`}
              aria-selected={selected}
              aria-controls="rate-panel"
              tabIndex={selected ? 0 : -1}
              onClick={() => setLocale(tab.id)}
              className={cn(
                'text-[13px] transition-colors sm:text-sm',
                selected ? 'text-neutral-200' : 'text-neutral-600 hover:text-neutral-400',
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        id="rate-panel"
        aria-labelledby={`rate-locale-tab-${locale}`}
        className={`${bodyClassName} space-y-10`}
      >
        <p>
          {locale === 'id'
            ? 'Starting rate buat paid TikTok collab di @ialdyksma.'
            : 'Starting rates for paid TikTok collabs on @ialdyksma.'}
        </p>

        <section className="space-y-5">
          <h2 className={headingClassName}>Rates</h2>
          <ul className="space-y-5">
            {items.map((item) => (
              <li
                key={item.name}
                className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <div className="min-w-0">
                  <p className="text-neutral-200">{item.name}</p>
                  <p className="mt-0.5 text-neutral-500">{item.detail}</p>
                </div>
                <p className="shrink-0 text-neutral-200 sm:text-right">{item.price}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={headingClassName}>Notes</h2>
          <ul className="list-disc space-y-2 pl-5">
            {notes[locale].map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </section>

        <section className="space-y-4">
          <h2 className={headingClassName}>Contact</h2>
          <p>
            {locale === 'id' ? 'Mau quote? Chat di ' : 'Want a quote? Message on '}
            <TextLink href="https://www.linkedin.com/in/iputualdy/" external>
              LinkedIn
            </TextLink>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
