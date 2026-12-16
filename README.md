# Kamran — The Quest Log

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
