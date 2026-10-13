import { describe, expect, it } from "vitest";
import { bentoSlot } from "@/lib/utils/bento";

/** Column width + row span of a slot's classes. */
function size(slot: string) {
  const cols = Number(/col-span-(\d+)/.exec(slot)?.[1] ?? 0);
  const rows = Number(/row-span-(\d+)/.exec(slot)?.[1] ?? 1);
  return { cols, rows };
}

describe("bentoSlot", () => {
  it("fills every row exactly for any number of projects", () => {
    for (let total = 1; total <= 20; total++) {
      let area = 0;
      for (let i = 0; i < total; i++) {
        const { cols, rows } = size(bentoSlot(i, total));
        expect(cols).toBeGreaterThan(0);
        area += cols * rows;
      }
      // Whole rows of 12 columns, nothing left over.
      expect(area % 12).toBe(0);
    }
  });

  it("uses the interlocking 7/5 block for six projects", () => {
    const slots = Array.from({ length: 6 }, (_, i) => bentoSlot(i, 6));
    expect(slots.map((s) => size(s).cols)).toEqual([7, 5, 5, 5, 5, 7]);
    expect(size(slots[0]).rows).toBe(2);
    expect(size(slots[5]).rows).toBe(2);
  });
});
