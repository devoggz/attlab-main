/** Quotation engine, ported 1:1 from the former Go backend. Pure functions. */
import type { AdditionalCosts, QuoteItem } from "@/types/quote";
import type { Product, PricingRule, DeliveryZone } from "@/types/admin";
import { HttpError } from "./errors";

export const TAX_RATE = 0.16;

export type LineInput = { product: Product; rule: PricingRule; quantity: number };

export type PricingInput = {
  lines: LineInput[];
  additionalCosts: AdditionalCosts;
  deliveryZone?: DeliveryZone | null;
  rush?: boolean;
};

export type PricingResult = {
  items: QuoteItem[];
  deliveryCost: number;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
};

const round2 = (v: number) => Math.round(v * 100) / 100;

const additionalTotal = (c: AdditionalCosts) =>
  c.design + c.photography + c.video + c.finishing + c.otherServices;

export function calculate(input: PricingInput): PricingResult {
  if (input.lines.length === 0) {
    throw new HttpError(400, "NO_LINE_ITEMS", "A quote must have at least one line item.");
  }
  if (Object.values(input.additionalCosts).some((v) => v < 0)) {
    throw new HttpError(400, "NEGATIVE_COST", "Cost values cannot be negative.");
  }

  let lineItemsTotal = 0;
  const items: QuoteItem[] = input.lines.map(({ product, rule, quantity }, i) => {
    if (!Number.isInteger(quantity) || quantity <= 0) {
      throw new HttpError(400, "INVALID_QUANTITY", "Quantity must be a positive integer.");
    }
    if (product.unitCost < 0) throw new HttpError(400, "NEGATIVE_COST", "Cost values cannot be negative.");

    let multiplier = 1 + rule.markupPercent;
    if (input.rush && rule.rushMultiplier > 0) multiplier *= rule.rushMultiplier;

    const lineTotal = round2(quantity * product.unitCost * multiplier);
    lineItemsTotal += lineTotal;

    return {
      id: `item_${i + 1}`,
      productId: product.id,
      productName: product.name,
      quantity,
      unitCost: product.unitCost,
      markupPercent: rule.markupPercent,
      lineTotal,
    };
  });

  let deliveryCost = 0;
  if (input.deliveryZone) {
    if (input.deliveryZone.cost < 0) throw new HttpError(400, "NEGATIVE_COST", "Cost values cannot be negative.");
    deliveryCost = input.deliveryZone.cost;
  }

  const subtotal = round2(lineItemsTotal + additionalTotal(input.additionalCosts) + deliveryCost);
  const taxAmount = round2(subtotal * TAX_RATE);
  const total = round2(subtotal + taxAmount);

  return { items, deliveryCost, subtotal, taxRate: TAX_RATE, taxAmount, total };
}
