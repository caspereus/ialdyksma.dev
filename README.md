# ialdyksma.dev

Personal website and blog of [Aldy Kusuma](https://ialdyksma.dev).

## Tech stack

- [Next.js 16](https://nextjs.org/) (App Router)
- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [MDX](https://mdxjs.com/) with [sugar-high](https://github.com/huozhi/sugar-high) syntax highlighting
- [oxlint and oxfmt](https://oxc.rs/)
- [Vercel Analytics](https://vercel.com/analytics) and Speed Insights

## Getting started

**Requirements:** Node.js 20.9+

```bash
yarn install
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

| Command | Description |
| --- | --- |
| `yarn dev` | Start the development server |
| `yarn build` | Create a production build |
| `yarn start` | Serve the production build |
| `yarn lint` | Run oxlint and oxfmt checks |
| `yarn format` | Auto-fix lint issues and format code |
| `yarn type-check` | Run TypeScript type checking |
| `yarn commit` | Create a conventional commit via Commitizen |

## Project structure

```
src/
├── app/          # Routes, metadata files and global styles
├── components/   # UI, grouped into home and blog
├── content/      # Blog posts as MDX files
└── lib/          # Data loading, metadata and helpers
```

Add a post by creating an MDX file in `src/content/posts/`.

## License

All rights reserved.
