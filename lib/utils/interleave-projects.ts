/** Categories that are photographic / film work; everything else is design. */
const MEDIA = new Set(["photography", "film"]);

const isMedia = (p: { category: string }) =>
  MEDIA.has(p.category.trim().toLowerCase());

/**
 * Intermixes design work with photography / film so the grid never runs a long
 * streak of one kind. Starts with the kind of the first item, then alternates;
 * when one kind runs out the rest follow. The relative order inside each kind
 * is preserved, so any ranking applied beforehand (e.g. featured first) holds.
 */
export function interleaveProjects<T extends { category: string }>(
  items: T[],
): T[] {
  const media = items.filter(isMedia);
  const design = items.filter((p) => !isMedia(p));
  if (media.length === 0 || design.length === 0) return [...items];

  const [first, second] =
    items.length > 0 && isMedia(items[0]) ? [media, design] : [design, media];
  const out: T[] = [];
  for (let i = 0; i < Math.max(first.length, second.length); i++) {
    if (i < first.length) out.push(first[i]);
    if (i < second.length) out.push(second[i]);
  }
  return out;
}
