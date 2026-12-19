# ialdyksma.dev

The personal website and blog of [Aldy Kusuma](https://www.ialdyksma.dev).

## Getting started

You need Node.js 20.9 or newer and Yarn 4.

```bash
corepack enable
yarn install
yarn dev
```

Then open [localhost:3000](http://localhost:3000).

## Writing a post

Add an `.mdx` file to `src/content/posts/`. The file name becomes the URL.

```mdx
---
title: 'Post title'
publishedAt: '2026-01-31'
topics: 'career'
language: 'en'
summary: 'One or two sentences about the post.'
---

Content starts here.
```

## Writing a case study

Add an `.mdx` file to `src/content/case-studies/`. The file name becomes the URL under `/case-studies`. The front matter is the same as a post, plus `role` and `company`, which groups the lists. The years and the order of the companies are in `src/lib/companies.ts`. Use `Personal projects` as the company for your own work, name the project in `role`, and add its year as `period`.

## License

All rights reserved.
