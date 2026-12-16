# Kamran — The Quest Log

[![Deploy](https://github.com/vramdhanie/kamran/actions/workflows/deploy.yml/badge.svg)](https://github.com/vramdhanie/kamran/actions/workflows/deploy.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-c9a227.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-static_export-black?logo=nextdotjs)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38BDF8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![GitHub Pages](https://img.shields.io/badge/GitHub-Pages-222?logo=github)](https://pages.github.com/)

Short stories by Kamran, published at [kamranramdhanie.com](https://kamranramdhanie.com). Every story is a quest.

## Adding a story

1. Create `content/stories/<slug>.mdx` with frontmatter:

   ```yaml
   ---
   title: "The Story Title"
   date: "2026-12-15"
   dateDisplay: "December 2026"
   quest: 2            # next quest number — drives ordering
   excerpt: "One or two teaser sentences shown on the front page."
   ---
   ```

2. Write the story below the frontmatter in plain Markdown.
3. Push to `main` — GitHub Actions builds and deploys automatically.

The newest quest is featured on the front page; earlier quests move to the shelf below it.

## Development

```bash
pnpm install
pnpm dev        # http://localhost:3226
pnpm build      # static export to out/
```

Next.js (static export) + TypeScript + Tailwind CSS, deployed to GitHub Pages.

## License

The site code is [MIT licensed](LICENSE). The stories themselves (everything in `content/stories/`) are © Kamran Ramdhanie, all rights reserved — they are his, not part of the license.
