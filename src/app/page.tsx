import Link from "next/link";
import Hero from "@/components/Hero";
import { getAllStories, romanQuest } from "@/lib/stories";

export default function Home() {
  const stories = getAllStories();
  const [featured, ...rest] = stories;
  const futureSlots = Math.max(3 - rest.length, 1);

  return (
    <main>
      <Hero storyCount={stories.length} />

      {featured && (
        <section className="relative mx-auto -mt-7 mb-14 max-w-[760px] px-5">
          <article className="parchment rounded px-8 py-10 sm:px-12">
            <div className="font-display text-xs uppercase tracking-[.3em] text-crimson">
              Quest {romanQuest(featured.quest)} — Featured Story
            </div>
            <h2 className="mb-1 mt-2 font-display text-[34px] text-[#1d1407]">{featured.title}</h2>
            <div className="mb-4 text-[15px] italic text-[#6b5a3e]">
              Written by Kamran · {featured.dateDisplay} · a short story
            </div>
            <div className="tale">
              <p>{featured.excerpt}</p>
            </div>
            <Link
              href={`/stories/${featured.slug}/`}
              className="mt-3 inline-block rounded-[3px] border border-gold bg-moss px-6 py-3 font-display text-[15px] tracking-[.15em] text-parch shadow-[0_3px_0_#000] hover:bg-moss-light"
            >
              ⚔ Read the Full Tale
            </Link>
          </article>
        </section>
      )}

      <section className="mx-auto mb-20 max-w-[760px] px-5">
        <h3 className="mb-5 text-center font-display text-sm uppercase tracking-[.25em] text-gold-light">
          {rest.length > 0 ? "Earlier Quests" : "Future Quests"}
        </h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-3.5">
          {rest.map((s) => (
            <Link
              key={s.slug}
              href={`/stories/${s.slug}/`}
              className="rounded-md border border-gold/40 p-4 text-center text-faded transition-colors hover:border-gold hover:text-parch"
            >
              <b className="mb-1 block font-display text-[15px]">Quest {romanQuest(s.quest)}</b>
              {s.title}
            </Link>
          ))}
          {Array.from({ length: futureSlots }, (_, i) => (
            <div key={i} className="rounded-md border border-dashed border-gold/40 p-4 text-center text-dim">
              <b className="mb-1 block font-display text-[15px] text-[#bfb290]">
                Quest {romanQuest(stories.length + i + 1)}
              </b>
              ???
              <br />
              Not yet written
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
