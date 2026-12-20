// The apex is the primary domain on Vercel; www redirects to it.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://ialdyksma.dev';

export const SITE_NAME = 'ialdyksma.dev';

export const SITE_HANDLE = 'ialdyksma';

export const SITE_AUTHOR = 'Aldy Kusuma';

export const SITE_AUTHOR_FULL = 'I Putu Aldy Cahyakusuma';

export const CONTACT_EMAIL = 'aldy.iputu222@gmail.com';

export const SITE_DESCRIPTION =
  'Personal site of Aldy Kusuma (ialdyksma). Software engineer at Pintu. Writing about React, TypeScript, web development, and software engineering.';

export const TWITTER_HANDLE = '@ialdyksma';

export const SOCIAL_PROFILES = [
  'https://github.com/caspereus',
  'https://github.com/ialdyksma',
  'https://www.linkedin.com/in/iputualdy/',
  'https://medium.com/@ialdyksma',
  'https://x.com/ialdyksma',
  'https://www.tiktok.com/@ialdyksma',
] as const;
