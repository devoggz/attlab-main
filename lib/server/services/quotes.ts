import type { AdditionalCosts, Quote, QuoteStatus } from "@/types/quote";
import { HttpError } from "../errors";
import { db, newId, nextNumber } from "../store";
import { products, pricingRules, deliveryZones } from "../seed";
import { calculate } from "../pricing";
import { canTransitionQuote } from "../state-machines";
import { findOrCreateClient } from "./clients";

export const listQuotes = () => db.quotes;

const notFound = () => new HttpError(404, "QUOTE_NOT_FOUND", "No quote matches that ID.");

export function getQuote(id: string): Quote {
  const q = db.quotes.find((x) => x.id === id);
  if (!q) throw notFound();
  return q;
}

/** Moves a quote through `path` one legal step at a time; throws on an illegal step. */
export function advanceQuote(q: Quote, path: QuoteStatus[], errorFactory: () => HttpError): void {
  let status = q.status;
  for (const next of path) {
    if (!canTransitionQuote(status, next)) throw errorFactory();
    status = next;
  }
  q.status = status;
}

/** Idempotent: converting the same request twice returns the existing quote. */
export function convertRequest(requestId: string): Quote {
  const existing = db.quotes.find((q) => q.quoteRequestId === requestId);
  if (existing) return existing;

  const request = db.quoteRequests.find((r) => r.id === requestId);
  if (!request) throw new HttpError(404, "QUOTE_REQUEST_NOT_FOUND", "No quote request matches that ID.");

  const client = findOrCreateClient(request.organization, request.contactPerson, request.email, request.phone);

  const quote: Quote = {
    id: newId("quote"),
    quoteNumber: "",
    quoteRequestId: request.id,
    clientId: client.id,
    projectName: request.projectName,
    status: "DRAFT",
    items: [],
    additionalCosts: { design: 0, photography: 0, video: 0, finishing: 0, otherServices: 0 },
    deliveryZoneId: "",
    deliveryCost: 0,
    rush: false,
    subtotal: 0,
    taxRate: 0,
    taxAmount: 0,
    total: 0,
    createdAt: new Date().toISOString(),
    pricedAt: null,
  };
  db.quotes.push(quote);
  return quote;
}

export type PriceInput = {
  lines: { productId: string; quantity: number }[];
  additionalCosts?: Partial<AdditionalCosts>;
  deliveryZoneId?: string;
  rush?: boolean;
};

/** Runs the quotation engine and moves DRAFT → SUBMITTED → UNDER_REVIEW → QUOTED. */
export function priceQuote(quoteId: string, input: PriceInput): Quote {
  const quote = getQuote(quoteId);
  if (quote.status !== "DRAFT") {
    throw new HttpError(409, "QUOTE_NOT_PRICEABLE", "This quote is not in a state that can be priced.");
  }

  const lines = (input.lines ?? []).map((li) => {
    const product = products.find((p) => p.id === li.productId);
    if (!product) throw new HttpError(400, "PRODUCT_NOT_FOUND", "One of the requested products doesn't exist.");
    const rule = pricingRules.find((r) => r.category === product.category);
    if (!rule) {
      throw new HttpError(400, "PRICING_RULE_NOT_FOUND", "No pricing rule exists for one of the requested products.");
    }
    return { product, rule, quantity: li.quantity };
  });

  let zone = null;
  if (input.deliveryZoneId) {
    zone = deliveryZones.find((z) => z.id === input.deliveryZoneId) ?? null;
    if (!zone) throw new HttpError(400, "DELIVERY_ZONE_NOT_FOUND", "Unknown delivery zone.");
  }

  const additionalCosts: AdditionalCosts = {
    design: 0, photography: 0, video: 0, finishing: 0, otherServices: 0,
    ...input.additionalCosts,
  };

  const result = calculate({ lines, additionalCosts, deliveryZone: zone, rush: input.rush });

  advanceQuote(quote, ["SUBMITTED", "UNDER_REVIEW", "QUOTED"], () =>
    new HttpError(409, "QUOTE_NOT_PRICEABLE", "This quote is not in a state that can be priced.")
  );

  if (!quote.quoteNumber) {
    quote.quoteNumber = nextNumber("QUO", db.quotes.map((q) => q.quoteNumber), new Date().getUTCFullYear());
  }
  quote.items = result.items;
  quote.additionalCosts = additionalCosts;
  quote.deliveryZoneId = input.deliveryZoneId ?? "";
  quote.deliveryCost = result.deliveryCost;
  quote.rush = input.rush ?? false;
  quote.subtotal = result.subtotal;
  quote.taxRate = result.taxRate;
  quote.taxAmount = result.taxAmount;
  quote.total = result.total;
  quote.pricedAt = new Date().toISOString();
  return quote;
}

export function sendQuote(quoteId: string): Quote {
  const quote = getQuote(quoteId);
  advanceQuote(quote, ["SENT"], () =>
    new HttpError(409, "INVALID_STATUS_TRANSITION", "This quote can't be sent from its current status.")
  );
  return quote;
}
