import { describe, it, expect } from "vitest";
import {
  allShopProducts,
  getShopProductBySlug,
} from "@/lib/content/shop-products";
import {
  buildEnquiryHref,
  emptyValues,
  enquiryPrefill,
  isConfigurable,
  summaryRows,
  validateConfig,
  visibleFields,
  MAX_CONFIG_CHARS,
  type ConfigValues,
} from "@/lib/shop/configurator";

function product(slug: string) {
  // allShopProducts, so products switched off with `hidden` stay covered.
  const p = allShopProducts.find((x) => x.slug === slug);
  if (!p || !isConfigurable(p)) throw new Error(`${slug} is not configurable`);
  return p;
}

describe("gift sets configurator", () => {
  const p = product("corporate-gift-sets");
  const f = p.detail.fields;

  it("requires package, components, quantity, branding and packaging", () => {
    const errors = validateConfig(f, emptyValues(f));
    expect(Object.keys(errors).sort()).toEqual(
      ["branding", "components", "package", "packaging", "quantity"].sort(),
    );
  });

  it("validates quantity bounds and whole numbers", () => {
    const base: ConfigValues = { ...emptyValues(f), quantity: "0" };
    expect(validateConfig(f, base).quantity).toMatch(/minimum/i);
    expect(validateConfig(f, { ...base, quantity: "12.5" }).quantity).toMatch(
      /whole number/i,
    );
    expect(validateConfig(f, { ...base, quantity: "999999" }).quantity).toMatch(
      /or fewer/i,
    );
    expect(validateConfig(f, { ...base, quantity: "25" }).quantity).toBeUndefined();
  });

  it("keeps optional extras out of the summary unless selected", () => {
    const values: ConfigValues = {
      ...emptyValues(f),
      package: "executive",
      components: ["notebook", "pen"],
      quantity: "40",
    };
    const labels = summaryRows(f, values).map((r) => r.label);
    expect(labels).not.toContain("Optional extras");

    const withExtra = summaryRows(f, { ...values, extras: ["tote"] });
    expect(withExtra.find((r) => r.label === "Optional extras")?.value).toBe(
      "Tote bag",
    );
  });
});

describe("welcome kits conditional fields", () => {
  const p = product("employee-welcome-kits");
  const f = p.detail.fields;
  const ids = (v: ConfigValues) => visibleFields(f, v).map((x) => x.id);

  it("shows kit items only for a custom kit", () => {
    const v = emptyValues(f);
    expect(ids(v)).not.toContain("items");
    expect(ids({ ...v, kit: "custom" })).toContain("items");
    expect(ids({ ...v, kit: "base" })).not.toContain("items");
  });

  it("shows apparel fields for the base kit, or a custom kit with apparel", () => {
    const v = emptyValues(f);
    expect(ids({ ...v, kit: "base" })).toContain("sizes");
    expect(ids({ ...v, kit: "custom", items: ["card"] })).not.toContain("sizes");
    expect(ids({ ...v, kit: "custom", items: ["apparel"] })).toContain("sizes");
  });

  it("requires sizes to add up to the number of recipients", () => {
    const v: ConfigValues = {
      ...emptyValues(f),
      kit: "base",
      recipients: "10",
      garment: "polo",
      names: "none",
      sizes: { m: 4, l: 4 },
    };
    expect(validateConfig(f, v).sizes).toMatch(/add up to 8/);
    expect(
      validateConfig(f, { ...v, sizes: { m: 6, l: 4 } }).sizes,
    ).toBeUndefined();
  });

  it("does not validate hidden fields", () => {
    const v: ConfigValues = {
      ...emptyValues(f),
      kit: "custom",
      items: ["card"],
      recipients: "5",
      names: "none",
    };
    const errors = validateConfig(f, v);
    expect(errors.sizes).toBeUndefined();
    expect(errors.garment).toBeUndefined();
  });
});

describe("landscape prints", () => {
  const p = product("kenya-landscape-prints");
  const f = p.detail.fields;

  it("shows frame options only when framed", () => {
    const v = emptyValues(f);
    const shown = (x: ConfigValues) => visibleFields(f, x).map((i) => i.id);
    expect(shown({ ...v, framing: "unframed" })).not.toContain("frame-finish");
    expect(shown({ ...v, framing: "framed" })).toContain("frame-finish");
    expect(shown({ ...v, framing: "framed" })).toContain("mounting");
  });
});

describe("stationery", () => {
  const p = product("corporate-stationery");
  const f = p.detail.fields;

  it("needs at least one item quantity", () => {
    const v = emptyValues(f);
    expect(validateConfig(f, v).items).toMatch(/at least one/i);
    expect(
      validateConfig(f, { ...v, items: { letterheads: 100 } }).items,
    ).toBeUndefined();
  });

  it("summarises per-item quantities and skips zeros", () => {
    const rows = summaryRows(f, {
      ...emptyValues(f),
      items: { "business-cards": 500, letterheads: 0, envelopes: 250 },
    });
    expect(rows.find((r) => r.id === "items")?.value).toBe(
      "Business cards × 500; Branded envelopes × 250",
    );
  });
});

describe("enquiry hand-off", () => {
  const p = product("corporate-gift-sets");
  const f = p.detail.fields;
  const values: ConfigValues = {
    ...emptyValues(f),
    package: "signature",
    components: ["notebook"],
    quantity: "60",
    branding: ["advise"],
    packaging: "gift-box",
    message: "Thank you & congratulations",
  };

  it("carries product, quantity and configuration through the URL", () => {
    const href = buildEnquiryHref(p, values);
    const url = new URL(href, "https://example.test");
    expect(url.pathname).toBe("/request-a-quote");
    expect(url.searchParams.get("product")).toBe("corporate-gift-sets");
    expect(url.searchParams.get("qty")).toBe("60");
    const config = url.searchParams.get("config") ?? "";
    expect(config).toContain("Package: Signature");
    expect(config).toContain("Thank you & congratulations");
    expect(config).toContain("no price has been shown");
  });

  it("prefills the quote form from those parameters", () => {
    const config = new URL(buildEnquiryHref(p, values), "https://x.test")
      .searchParams.get("config")!;
    const prefill = enquiryPrefill(p, { qty: "60", config });
    expect(prefill.values.projectName).toBe("Corporate Gift Sets");
    expect(prefill.values.quantity).toBe("60");
    expect(prefill.values.description).toBe(config);
    expect(prefill.making).toBe("Print");
  });

  it("ignores bad quantities and caps oversized config", () => {
    const prefill = enquiryPrefill(p, {
      qty: "abc",
      config: "x".repeat(MAX_CONFIG_CHARS * 2),
    });
    expect(prefill.values.quantity).toBeUndefined();
    expect(prefill.values.description!.length).toBeLessThanOrEqual(
      MAX_CONFIG_CHARS,
    );
  });

  it("only prefills the project name for legacy products", () => {
    const legacy = getShopProductBySlug("custom-apparel")!;
    expect(enquiryPrefill(legacy, { qty: "5", config: "anything" })).toEqual({
      values: { projectName: "Studio Apparel" },
    });
  });
});
