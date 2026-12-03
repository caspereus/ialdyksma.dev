# ialdyksma.dev

The personal website and blog of [Aldy Kusuma](https://www.ialdyksma.dev), a software engineer at Pintu.

A single column, dark, text first site: a short introduction, a GitHub contribution heatmap, writing, and the tools I use.

## Features

1. Blog posts written in MDX, with syntax highlighting and a table of contents rail
2. GitHub contributions from two accounts merged into one heatmap, refreshed daily
3. RSS feed, sitemap, structured data and generated Open Graph images

## Tech stack

1. [Next.js 16](https://nextjs.org/) (App Router) and [React 19](https://react.dev/)
2. [TypeScript](https://www.typescriptlang.org/) and [Tailwind CSS 3](https://tailwindcss.com/)
3. [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote) and [sugar-high](https://github.com/huozhi/sugar-high)
4. [oxlint and oxfmt](https://oxc.rs/)
5. [Vercel Analytics](https://vercel.com/analytics) and Speed Insights

## Getting started

You need Node.js 20.9 or newer and Yarn 4.

```bash
corepack enable
yarn install
yarn dev
```

Then open [localhost:3000](http://localhost:3000).

## Scripts

| Command | What it does |
| --- | --- |
| `yarn dev` | Starts the development server |
| `yarn build` | Creates a production build |
| `yarn start` | Serves the production build |
| `yarn lint` | Checks code with oxlint and oxfmt |
| `yarn format` | Fixes lint issues and formats code |
| `yarn type-check` | Runs the TypeScript compiler |
| `yarn commit` | Writes a conventional commit with Commitizen |

## Project structure

```
src/
├── app/          Routes, metadata files and global styles
├── components/   UI, with home and blog groups
├── content/      Blog posts
└── lib/          Data loading, metadata and helpers
```

## Writing a post

Add an `.mdx` file to `src/content/posts/`. The file name becomes the URL.

```mdx
---
title: 'Post title'
publishedAt: '2026-01-31'
topics: 'career|react'
language: 'en'
summary: 'One or two sentences about the post.'
---

Content starts here.
```

Separate several topics with `|`. A `thumbnail` field is optional.

## Configuration

Site name, description and social links live in `src/lib/site.ts`. Set `NEXT_PUBLIC_SITE_URL` to override the site address. The GitHub accounts shown in the heatmap are listed in `src/lib/contributions.ts`.

## License

All rights reserved.
