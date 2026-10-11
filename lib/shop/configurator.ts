/**
 * Pure logic behind the Shop product configurator — visibility, validation,
 * the order summary and the hand-off to /request-a-quote. No React, no
 * pricing: every product is enquiry-based until verified prices exist.
 */
import { ROUTES } from "@/lib/constants/routes";
import type {
  ConfigurableShopProduct,
  ShopCondition,
  ShopConfiguratorField,
  ShopOption,
  ShopProduct,
} from "@/types/shop";

export type FieldValue = string | string[] | Record<string, number>;
export type ConfigValues = Record<string, FieldValue>;
export type ConfigErrors = Record<string, string>;
export type SummaryRow = { id: string; label: string; value: string };

/** Longest configuration summary carried to the quote form in the URL. */
export const MAX_CONFIG_CHARS = 3500;
const MAX_DIGITS = 9;

export function isConfigurable(
  product: ShopProduct,
): product is ConfigurableShopProduct {
  return product.detail !== undefined;
}

/* ------------------------------ value access ------------------------------ */

export const asText = (v: FieldValue | undefined): string =>
  typeof v === "string" ? v : "";

export const asList = (v: FieldValue | undefined): string[] =>
  Array.isArray(v) ? v : [];

export const asCounts = (v: FieldValue | undefined): Record<string, number> =>
  v && typeof v === "object" && !Array.isArray(v) ? v : {};

export function parseWholeNumber(raw: string): number | null {
  const t = raw.trim();
  if (!new RegExp(`^\\d{1,${MAX_DIGITS}}$`).test(t)) return null;
  return Number(t);
}

export function emptyValues(fields: ShopConfiguratorField[]): ConfigValues {
  const values: ConfigValues = {};
  for (const f of fields) {
    if (f.type === "multi") values[f.id] = [];
    else if (f.type === "counts") values[f.id] = {};
    else values[f.id] = "";
  }
  return values;
}

/* ------------------------------- visibility ------------------------------- */

function conditionMet(c: ShopCondition, values: ConfigValues): boolean {
  const v = values[c.fieldId];
  if (typeof v === "string") return c.oneOf.includes(v);
  if (Array.isArray(v)) return v.some((x) => c.oneOf.includes(x));
  return false;
}

/**
 * Fields currently on screen. A conditional field can only depend on a field
 * listed before it, and only while that field is itself visible.
 */
export function visibleFields(
  fields: ShopConfiguratorField[],
  values: ConfigValues,
): ShopConfiguratorField[] {
  const shown = new Set<string>();
  const out: ShopConfiguratorField[] = [];
  for (const f of fields) {
    if (f.showWhen) {
      const ok = f.showWhen.some(
        (c) => shown.has(c.fieldId) && conditionMet(c, values),
      );
      if (!ok) continue;
    }
    shown.add(f.id);
    out.push(f);
  }
  return out;
}

/* -------------------------------- validation ------------------------------- */

export function validateConfig(
  fields: ShopConfiguratorField[],
  values: ConfigValues,
): ConfigErrors {
  const errors: ConfigErrors = {};

  for (const f of visibleFields(fields, values)) {
    const v = values[f.id];

    switch (f.type) {
      case "single":
        if (f.required && !asText(v)) errors[f.id] = "Choose one option.";
        break;

      case "multi": {
        const min = f.required ? (f.minSelected ?? 1) : 0;
        if (asList(v).length < min) {
          errors[f.id] =
            min === 1
              ? "Select at least one option."
              : `Select at least ${min} options.`;
        }
        break;
      }

      case "quantity": {
        const raw = asText(v).trim();
        if (!raw) {
          if (f.required) errors[f.id] = "Enter a quantity.";
          break;
        }
        const n = parseWholeNumber(raw);
        if (n === null) errors[f.id] = "Enter a whole number.";
        else if (n < f.min) errors[f.id] = `The minimum is ${f.min}.`;
        else if (f.max !== undefined && n > f.max) {
          errors[f.id] = `Enter ${f.max.toLocaleString("en-GB")} or fewer.`;
        }
        break;
      }

      case "counts": {
        const total = Object.values(asCounts(v)).reduce((a, b) => a + b, 0);
        if (f.required && total <= 0) {
          errors[f.id] = "Enter a quantity for at least one item.";
          break;
        }
        if (f.totalMustEqual && total > 0) {
          const target = parseWholeNumber(asText(values[f.totalMustEqual]));
          if (target !== null && total !== target) {
            errors[f.id] =
              `These add up to ${total}, but the quantity above is ${target}.`;
          }
        }
        break;
      }

      case "text": {
        const t = asText(v).trim();
        if (f.required && !t) errors[f.id] = "This field is required.";
        else if (t.length > f.maxLength) {
          errors[f.id] = `Keep this under ${f.maxLength} characters.`;
        }
        break;
      }
    }
  }

  return errors;
}

/* ---------------------------------- summary --------------------------------- */

const optionLabel = (options: ShopOption[], id: string) =>
  options.find((o) => o.id === id)?.label ?? id;

/** One row per visible field that has an answer, in schema order. */
export function summaryRows(
  fields: ShopConfiguratorField[],
  values: ConfigValues,
): SummaryRow[] {
  const rows: SummaryRow[] = [];

  for (const f of visibleFields(fields, values)) {
    const v = values[f.id];
    let value = "";

    switch (f.type) {
      case "single":
        value = asText(v) ? optionLabel(f.options, asText(v)) : "";
        break;
      case "multi": {
        const chosen = asList(v);
        value = f.options
          .filter((o) => chosen.includes(o.id))
          .map((o) => o.label)
          .join("; ");
        break;
      }
      case "quantity": {
        const raw = asText(v).trim();
        const n = parseWholeNumber(raw);
        value = n === null ? raw : `${n}${f.unit ? ` ${f.unit}` : ""}`;
        break;
      }
      case "counts": {
        const counts = asCounts(v);
        value = f.options
          .filter((o) => (counts[o.id] ?? 0) > 0)
          .map((o) => `${o.label} × ${counts[o.id]}`)
          .join("; ");
        break;
      }
      case "text":
        value = asText(v).trim();
        break;
    }

    if (value) rows.push({ id: f.id, label: f.label, value });
  }

  return rows;
}

/** Plain-text summary that becomes the quote request's description. */
export function summariseConfig(
  product: ConfigurableShopProduct,
  values: ConfigValues,
): string {
  const lines = [
    `Shop enquiry: ${product.name}`,
    "Pricing: to be quoted — no price has been shown or agreed",
    "",
  ];
  for (const row of summaryRows(product.detail.fields, values)) {
    lines.push(`${row.label}: ${row.value}`);
  }
  return clampConfig(lines.join("\n"));
}

export function clampConfig(text: string): string {
  const t = text.trim();
  return t.length > MAX_CONFIG_CHARS ? `${t.slice(0, MAX_CONFIG_CHARS - 1)}…` : t;
}

/* ---------------------------- hand-off to the quote form -------------------- */

function primaryQuantity(
  product: ConfigurableShopProduct,
  values: ConfigValues,
): number | null {
  const field = visibleFields(product.detail.fields, values).find(
    (f) => f.type === "quantity",
  );
  return field ? parseWholeNumber(asText(values[field.id])) : null;
}

/**
 * /request-a-quote?product=<slug>&qty=<n>&config=<summary>
 * `product` is the existing convention; `qty` and `config` are additive.
 * Personal details are never collected by the configurator, so none are
 * placed in the URL.
 */
export function buildEnquiryHref(
  product: ConfigurableShopProduct,
  values: ConfigValues,
): string {
  const params = new URLSearchParams({ product: product.slug });
  const qty = primaryQuantity(product, values);
  if (qty !== null) params.set("qty", String(qty));
  params.set("config", summariseConfig(product, values));
  return `${ROUTES.requestQuote}?${params.toString()}`;
}

/** What /request-a-quote pre-fills for a given product + URL parameters. */
export function enquiryPrefill(
  product: ShopProduct,
  params: { qty?: string; config?: string },
): {
  values: { projectName: string; description?: string; quantity?: string };
  making?: string;
} {
  const values: {
    projectName: string;
    description?: string;
    quantity?: string;
  } = { projectName: product.name };

  if (!isConfigurable(product)) return { values };

  const config = params.config ? clampConfig(params.config) : "";
  if (config) values.description = config;

  const qty = params.qty ? parseWholeNumber(params.qty) : null;
  if (qty !== null) values.quantity = String(qty);

  return { values, making: product.detail.enquiryMaking };
}
