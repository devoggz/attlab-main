import { describe, it, expect } from "vitest";
import { calculate, TAX_RATE } from "@/lib/server/pricing";
import { HttpError } from "@/lib/server/errors";
import type { Product, PricingRule } from "@/types/admin";

const product = (unitCost: number): Product => ({ id: "p1", name: "Test", category: "TEST", unitCost, unit: "each" });
const rule = (markupPercent: number): PricingRule => ({ id: "r1", category: "TEST", markupPercent, rushMultiplier: 1.2 });
const none = { design: 0, photography: 0, video: 0, finishing: 0, otherServices: 0 };

describe("calculate", () => {
  it("multiplies quantity by unit cost", () => {
    const r = calculate({ lines: [{ product: product(100), rule: rule(0), quantity: 10 }], additionalCosts: none });
    expect(r.items[0].lineTotal).toBe(1000);
  });

  it("applies markup", () => {
    const r = calculate({ lines: [{ product: product(100), rule: rule(0.35), quantity: 10 }], additionalCosts: none });
    expect(r.items[0].lineTotal).toBe(1350);
  });

  it("applies rush multiplier on top of markup", () => {
    const r = calculate({ lines: [{ product: product(100), rule: rule(0.35), quantity: 10 }], additionalCosts: none, rush: true });
    expect(r.items[0].lineTotal).toBe(1620);
  });

  it("adds additional costs and delivery, then 16% tax", () => {
    const r = calculate({
      lines: [{ product: product(100), rule: rule(0), quantity: 10 }],
      additionalCosts: { ...none, design: 500, finishing: 250 },
      deliveryZone: { id: "z", name: "Nairobi", cost: 1500 },
    });
    expect(r.subtotal).toBe(3250);
    expect(r.taxRate).toBe(TAX_RATE);
    expect(r.taxAmount).toBe(520);
    expect(r.total).toBe(3770);
  });

  it("rejects empty quotes, bad quantities and negative costs", () => {
    const code = (fn: () => unknown) => {
      try { fn(); } catch (e) { return (e as HttpError).code; }
    };
    expect(code(() => calculate({ lines: [], additionalCosts: none }))).toBe("NO_LINE_ITEMS");
    expect(code(() => calculate({ lines: [{ product: product(1), rule: rule(0), quantity: 0 }], additionalCosts: none }))).toBe("INVALID_QUANTITY");
    expect(code(() => calculate({ lines: [{ product: product(1), rule: rule(0), quantity: 1.5 }], additionalCosts: none }))).toBe("INVALID_QUANTITY");
    expect(code(() => calculate({ lines: [{ product: product(1), rule: rule(0), quantity: 1 }], additionalCosts: { ...none, video: -1 } }))).toBe("NEGATIVE_COST");
  });
});
