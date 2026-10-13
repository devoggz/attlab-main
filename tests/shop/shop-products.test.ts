import { describe, it, expect } from "vitest";
import {
  allShopProducts,
  getShopProductBySlug,
  shopProducts,
} from "@/lib/content/shop-products";
import { MAX_CONFIG_CHARS } from "@/lib/shop/configurator";
import { WHAT_ARE_WE_MAKING_OPTIONS } from "@/types/quote-request";

const REQUIRED_SLUGS = [
  "employee-welcome-kits",
  "hospitality-print-collection",
  "digital-business-cards",
  "kenya-landscape-prints",
];

describe("shop catalogue", () => {
  it("resolves every required product by slug", () => {
    for (const slug of REQUIRED_SLUGS) {
      expect(getShopProductBySlug(slug)?.detail).toBeDefined();
    }
  });

  it("keeps the legacy products and returns undefined for unknown slugs", () => {
    expect(getShopProductBySlug("custom-apparel")).toBeDefined();
    expect(getShopProductBySlug("event-conference-kits")).toBeDefined();
    expect(getShopProductBySlug("nope")).toBeUndefined();
  });

  it("keeps gift sets and stationery out of the Shop for now", () => {
    for (const slug of ["corporate-gift-sets", "corporate-stationery"]) {
      expect(getShopProductBySlug(slug)).toBeUndefined();
      expect(shopProducts.map((p) => p.slug)).not.toContain(slug);
      // Still in the catalogue, ready to switch back on.
      expect(allShopProducts.find((p) => p.slug === slug)?.hidden).toBe(true);
    }
  });

  it("has unique ids and slugs", () => {
    expect(new Set(shopProducts.map((p) => p.id)).size).toBe(shopProducts.length);
    expect(new Set(shopProducts.map((p) => p.slug)).size).toBe(shopProducts.length);
  });
});

describe("kits", () => {
  const withKit = shopProducts.filter((p) => p.kit);

  it("gives every shown kit product at least three pieces", () => {
    expect(withKit.length).toBeGreaterThan(0);
    for (const p of withKit) expect(p.kit?.length).toBeGreaterThanOrEqual(3);
  });

  it.each(withKit.map((p) => [p.slug, p] as const))(
    "%s has unique pieces with numbered mockups in its own folder",
    (slug, product) => {
      const kit = product.kit ?? [];
      expect(new Set(kit.map((i) => i.id)).size).toBe(kit.length);
      kit.forEach((item, i) => {
        const n = String(i + 1).padStart(2, "0");
        expect(item.image.src).toBe(
          `/images/shop/${slug}/kit/${n}-${item.id}.jpg`,
        );
        expect(item.description.length).toBeGreaterThan(20);
      });
      expect(product.image?.src).toBe(`/images/shop/${slug}/cover.jpg`);
    },
  );

  it("never shows a price, currency or lead-time claim in kit copy", () => {
    const text = JSON.stringify(withKit.map((p) => p.kit));
    expect(text).not.toMatch(/[$€£]|\b(KES|KSh|USD)\b|\bdiscount\b|\bin stock\b/i);
    expect(text).not.toMatch(/\b\d+\s*(working\s*)?(days?|weeks?)\b/i);
  });
});

describe("product detail schemas", () => {
  const configurable = allShopProducts.filter((p) => p.detail);

  it.each(configurable.map((p) => [p.slug, p] as const))(
    "%s has a consistent configurator schema",
    (_slug, product) => {
      const { detail } = product;
      if (!detail) throw new Error("expected detail");

      expect(detail.pricingMode).toBe("enquiry");
      expect(WHAT_ARE_WE_MAKING_OPTIONS).toContain(detail.enquiryMaking);

      const ids = detail.fields.map((f) => f.id);
      expect(new Set(ids).size).toBe(ids.length);

      const seen = new Set<string>();
      for (const f of detail.fields) {
        // A conditional field may only depend on an earlier field.
        for (const c of f.showWhen ?? []) expect(seen.has(c.fieldId)).toBe(true);
        seen.add(f.id);

        if (f.type === "single" || f.type === "multi" || f.type === "counts") {
          const optionIds = f.options.map((o) => o.id);
          expect(new Set(optionIds).size).toBe(optionIds.length);
          expect(optionIds.length).toBeGreaterThan(0);
          if (f.type === "single" && f.showWhen) {
            for (const c of f.showWhen) {
              const dep = detail.fields.find((x) => x.id === c.fieldId);
              if (dep && "options" in dep) {
                for (const v of c.oneOf) {
                  expect(dep.options.map((o) => o.id)).toContain(v);
                }
              }
            }
          }
        }
        if (f.type === "quantity") expect(f.min).toBeGreaterThanOrEqual(1);
        if (f.type === "counts" && f.totalMustEqual) {
          expect(detail.fields.find((x) => x.id === f.totalMustEqual)?.type).toBe(
            "quantity",
          );
        }
      }

      // The configuration summary must always fit in the URL budget.
      const textBudget = detail.fields.reduce(
        (n, f) => n + (f.type === "text" ? f.maxLength : 0),
        0,
      );
      expect(textBudget).toBeLessThan(MAX_CONFIG_CHARS - 1000);
    },
  );

  it("never shows a price, currency or lead-time claim", () => {
    const text = JSON.stringify(configurable.map((p) => p.detail));
    expect(text).not.toMatch(/[$€£]|\b(KES|KSh|USD)\b|\bdiscount\b|\bin stock\b/i);
    expect(text).not.toMatch(/\b\d+\s*(working\s*)?(days?|weeks?)\b/i);
  });

  it("points the landscape photograph field at its collection", () => {
    const detail = getShopProductBySlug("kenya-landscape-prints")?.detail;
    const collection = detail?.collection;
    expect(collection).toBeDefined();
    const field = detail?.fields.find((f) => f.id === collection?.fieldId);
    expect(field?.type).toBe("single");
    if (field?.type === "single" && collection) {
      expect(field.options.map((o) => o.id)).toEqual(
        collection.photographs.map((p) => p.id),
      );
    }
    expect(
      new Set(collection?.photographs.map((p) => p.id)).size,
    ).toBe(collection?.photographs.length);
  });
});
