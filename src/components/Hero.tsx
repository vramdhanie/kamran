const STARS: Array<[string, string]> = [
  ["40px", "12%"],
  ["120px", "28%"],
  ["60px", "46%"],
  ["150px", "64%"],
  ["50px", "78%"],
  ["110px", "90%"],
];

function Heart({ dim = false }: { dim?: boolean }) {
  return (
    <svg width="22" height="20" viewBox="0 0 22 20" aria-hidden="true" className="drop-shadow-[0_2px_0_#000]">
      <path d="M11 19 2 10a6 6 0 1 1 9-7 6 6 0 1 1 9 7z" fill="#b5443c" opacity={dim ? 0.25 : 1} />
    </svg>
  );
}

export default function Hero({ storyCount }: { storyCount: number }) {
  const hearts = Math.min(storyCount, 5);
  return (
    <header
      className="relative overflow-hidden px-6 pb-16 pt-20 text-center"
      style={{ background: "radial-gradient(ellipse 80% 60% at 50% -10%, #2b4433 0%, transparent 60%), #0e1712" }}
    >
      {STARS.map(([top, left]) => (
        <i key={left} className="absolute h-[3px] w-[3px] rounded-full bg-gold-light opacity-70" style={{ top, left }} />
      ))}
      <svg viewBox="0 0 100 100" aria-hidden="true" className="mx-auto mb-4 h-[84px] w-[84px]">
        <polygon points="50,6 92,80 8,80" fill="none" stroke="#c9a227" strokeWidth="4" strokeLinejoin="round" />
        <polygon points="50,34 72,72 28,72" fill="#c9a227" opacity=".85" />
        <path d="M50 6 L50 34 M8 80 L28 72 M92 80 L72 72" stroke="#c9a22755" strokeWidth="2" />
      </svg>
      <div className="font-display text-[13px] uppercase tracking-[.35em] text-gold-light">The Chronicles of</div>
      <h1 className="my-2 font-display text-[clamp(38px,7vw,64px)] font-bold [text-shadow:0_2px_0_#000,0_0_40px_#c9a22733]">
        Kamran
      </h1>
      <p className="mx-auto max-w-[520px] text-xl italic text-faded">
        Writer of strange worlds. Solver of hard problems. Keeper of this quest log.
      </p>
      <div className="mt-6 flex justify-center gap-2">
        {Array.from({ length: 5 }, (_, i) => (
          <Heart key={i} dim={i >= hearts} />
        ))}
      </div>
    </header>
  );
}
