/**
 * Bento layout for the work grid (desktop, 12 columns). Returns the Tailwind
 * classes for the tile at `index` out of `total`.
 *
 * Every full set of six is one interlocking block of four rows:
 *
 *   [ A (7 × 2) ][ B (5) ]        [ D (5) ][ F (7 × 2) ]
 *   [           ][ C (5) ]        [ E (5) ][           ]
 *
 * (A, B, C then D, E, F — the second half mirrors the first.) Whatever is left
 * over fills its own last row exactly, so the grid never ends with a hole.
 * The grid itself must use `grid-flow-dense` so the mirrored half packs up.
 */
const BLOCK = [
  "lg:col-start-1 lg:col-span-7 lg:row-span-2",
  "lg:col-start-8 lg:col-span-5",
  "lg:col-start-8 lg:col-span-5",
  "lg:col-start-1 lg:col-span-5",
  "lg:col-start-1 lg:col-span-5",
  "lg:col-start-6 lg:col-span-7 lg:row-span-2",
];

const TAIL: string[][] = [
  [],
  ["lg:col-span-12"],
  ["lg:col-span-6", "lg:col-span-6"],
  ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4"],
  ["lg:col-span-6", "lg:col-span-6", "lg:col-span-6", "lg:col-span-6"],
  [
    "lg:col-span-6",
    "lg:col-span-6",
    "lg:col-span-4",
    "lg:col-span-4",
    "lg:col-span-4",
  ],
];

export function bentoSlot(index: number, total: number): string {
  const full = total - (total % BLOCK.length);
  if (index < full) return BLOCK[index % BLOCK.length];
  return TAIL[total % BLOCK.length][index - full] ?? "lg:col-span-4";
}
