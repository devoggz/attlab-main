/**
 * Hero composition: tiles snapped to the same grid pitch as the
 * background (--att-cell), anchored top-right so the lattice lines up
 * exactly. The big signal square is the wordmark's full-stop, scaled up.
 * Positions are [col, row, width, height] on an 8 × 7 lattice.
 */

type Tile = {
  at: [col: number, row: number, w: number, h: number];
  color: string;
  outline?: boolean;
};

const tiles: Tile[] = [
  { at: [5, 3, 3, 3], color: "var(--att-signal)" },
  { at: [7, 1, 2, 2], color: "var(--att-blue)" },
  { at: [5, 1, 1, 1], color: "var(--att-teal)" },
  { at: [6, 2, 1, 1], color: "var(--att-green)" },
  { at: [3, 3, 2, 2], color: "var(--att-purple)" },
  { at: [2, 5, 1, 1], color: "var(--att-orange)" },
  { at: [4, 6, 1, 1], color: "transparent", outline: true },
  { at: [8, 4, 1, 1], color: "transparent", outline: true },
  { at: [6, 6, 2, 2], color: "var(--att-ink)" },
  { at: [8, 6, 1, 1], color: "var(--att-green)" },
  { at: [1, 2, 1, 1], color: "transparent", outline: true },
];

export function AttHeroMosaic() {
  return (
    <div
      className="att-mosaic absolute right-0 top-0 hidden sm:grid"
      aria-hidden="true"
    >
      {tiles.map((t, i) => (
        <span
          key={i}
          className={t.outline ? "att-tile att-tile-outline" : "att-tile"}
          style={{
            gridColumn: `${t.at[0]} / span ${t.at[2]}`,
            gridRow: `${t.at[1]} / span ${t.at[3]}`,
            backgroundColor: t.color,
            animationDelay: `${(i * 0.7) % 5}s`,
          }}
        />
      ))}
    </div>
  );
}
