import type { ProjectOpener } from "@/types/project";

/**
 * Chapter opener — one giant display word that "inks in" with the scroll
 * (outline first, then filled from the baseline up), followed by a
 * statement on the same golden-ratio offset the rest of the case study uses.
 *
 * Server component. The ink-in is CSS scroll-driven animation (see the
 * `aln-*` rules in globals.css); browsers without it show the outline.
 */
export function AttChapterOpener({ opener }: { opener: ProjectOpener }) {
  const text = (opener.body ?? []).join(" ").trim();
  const cut = text.search(/[.!?](\s|$)/);
  const lead = cut >= 0 ? text.slice(0, cut + 1) : text;
  const rest = cut >= 0 ? text.slice(cut + 1).trim() : "";

  return (
    <header className="aln flex flex-col gap-(--att-sp-lg)">
      <div>
        {opener.kicker && (
          <p data-fx="text" className="att-eyebrow">
            {opener.kicker}
          </p>
        )}
        <p aria-hidden="true" className="aln-display aln-giant aln-inkfill">
          {opener.display}
          <span className="att-dot" aria-hidden="true" />
        </p>
      </div>

      {(opener.heading || text) && (
        <div className="w-full">
          {opener.heading && (
            <h3
              data-fx="text"
              className="att-heading max-w-[16em] text-balance text-[clamp(var(--att-fs-2),1.1rem+1.8vw,var(--att-fs-5))]! leading-[1.05]! tracking-[-0.03em]!"
            >
              {opener.heading}
            </h3>
          )}
          {text && (
            <p
              data-fx="text"
              className="att-body mt-(--att-sp-md) max-w-[36em] text-[clamp(1.0625rem,0.95rem+0.55vw,1.3rem)]! leading-[1.618]! lg:ml-[38.2%]"
            >
              <span className="text-(--att-black)/90">{lead}</span>
              {rest && <span className="text-(--att-black)/55"> {rest}</span>}
            </p>
          )}
        </div>
      )}
    </header>
  );
}
