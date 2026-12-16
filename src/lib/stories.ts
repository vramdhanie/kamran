import fs from "fs";
import path from "path";
import matter from "gray-matter";

const STORIES_DIR = path.join(process.cwd(), "content", "stories");

export interface Story {
  slug: string;
  title: string;
  /** ISO date the story was written/published. */
  date: string;
  /** Human display for the date, e.g. "December 2026". */
  dateDisplay: string;
  /** 1-based quest number; ordering on the site. */
  quest: number;
  /** One-line teaser shown on cards. */
  excerpt: string;
  /** Raw MDX body. */
  body: string;
}

const ROMANS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];

export function romanQuest(n: number): string {
  return ROMANS[n - 1] ?? String(n);
}

export function getAllStories(): Story[] {
  if (!fs.existsSync(STORIES_DIR)) return [];
  return fs
    .readdirSync(STORIES_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((file) => {
      const slug = file.replace(/\.mdx?$/, "");
      const raw = fs.readFileSync(path.join(STORIES_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return {
        slug,
        title: data.title as string,
        date: data.date as string,
        dateDisplay: data.dateDisplay as string,
        quest: data.quest as number,
        excerpt: (data.excerpt as string) ?? "",
        body: content,
      };
    })
    .sort((a, b) => b.quest - a.quest);
}

export function getStory(slug: string): Story | undefined {
  return getAllStories().find((s) => s.slug === slug);
}

/** Latest quest is the featured one on the front page. */
export function getFeaturedStory(): Story | undefined {
  return getAllStories()[0];
}
