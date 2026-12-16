import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllStories, getStory, romanQuest } from "@/lib/stories";

export function generateStaticParams() {
  return getAllStories().map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) return {};
  return {
    title: story.title,
    description: story.excerpt,
    openGraph: { title: story.title, description: story.excerpt, type: "article" },
  };
}

export default async function StoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const story = getStory(slug);
  if (!story) notFound();

  return (
    <main className="mx-auto max-w-[760px] px-5 pb-20 pt-12">
      <Link href="/" className="font-display text-[13px] uppercase tracking-[.2em] text-gold-light hover:text-gold">
        ← Back to the Quest Log
      </Link>
      <article className="parchment mt-6 rounded px-8 py-10 sm:px-12">
        <div className="font-display text-xs uppercase tracking-[.3em] text-crimson">
          Quest {romanQuest(story.quest)}
        </div>
        <h1 className="mb-1 mt-2 font-display text-[36px] leading-tight text-[#1d1407]">{story.title}</h1>
        <div className="mb-6 text-[15px] italic text-[#6b5a3e]">
          Written by Kamran · {story.dateDisplay} · a short story
        </div>
        <div className="tale">
          <MDXRemote source={story.body} />
        </div>
      </article>
    </main>
  );
}
