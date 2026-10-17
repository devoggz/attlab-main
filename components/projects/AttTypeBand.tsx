import { cn } from "@/lib/utils/cn";

/**
 * A slow band of large words — alternating solid and outline, separated by
 * a small accent square. Pure CSS (pauses on hover, stops for reduced motion).
 * The second copy is hidden from assistive tech.
 */
export function AttTypeBand({ words }: { words: string[] }) {
  if (words.length === 0) return null;

  const row = (hidden: boolean) => (
    <ul
      aria-hidden={hidden || undefined}
      className="flex shrink-0 items-center"
    >
      {words.map((word, i) => (
        <li
          key={`${word}-${i}`}
          className="flex items-center gap-[clamp(1.25rem,3vw,3rem)] pr-[clamp(1.25rem,3vw,3rem)]"
        >
          <span
            className={cn(
              "aln-display whitespace-nowrap text-[clamp(2.6rem,1.4rem+5.6vw,7rem)] leading-[1.05]",
              i % 2 === 1 && "aln-outline",
            )}
          >
            {word}
          </span>
          <span aria-hidden="true" className="aln-dot" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="aln aln-marquee" data-fx="text">
      <div className="aln-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
