/** Quote + order lifecycles, ported from the former Go backend (quotes + orders state machines) */
import type { QuoteStatus } from "@/types/quote";
import type { OrderStatus } from "@/types/order";

export const QUOTE_TRANSITIONS: Record<QuoteStatus, QuoteStatus[]> = {
  DRAFT: ["SUBMITTED", "CANCELLED"],
  SUBMITTED: ["UNDER_REVIEW", "CANCELLED"],
  UNDER_REVIEW: ["QUOTED", "CANCELLED"],
  QUOTED: ["SENT", "CANCELLED", "EXPIRED"],
  SENT: ["VIEWED", "CANCELLED", "EXPIRED"],
  VIEWED: ["APPROVED", "REJECTED", "CANCELLED", "EXPIRED"],
  APPROVED: [],
  REJECTED: [],
  EXPIRED: [],
  CANCELLED: [],
};

export const canTransitionQuote = (from: QuoteStatus, to: QuoteStatus) =>
  QUOTE_TRANSITIONS[from]?.includes(to) ?? false;

const ORDER_SEQUENCE: OrderStatus[] = [
  "ORDER_RECEIVED", "CONFIRMED", "IN_PRODUCTION", "QUALITY_CHECK",
  "READY", "DISPATCHED", "DELIVERED", "COMPLETED",
];

/** Each status → next in sequence, plus CANCELLED (except from COMPLETED). */
export const ORDER_TRANSITIONS: Record<OrderStatus, OrderStatus[]> = (() => {
  const t = { CANCELLED: [] } as unknown as Record<OrderStatus, OrderStatus[]>;
  ORDER_SEQUENCE.forEach((status, i) => {
    const allowed: OrderStatus[] = [];
    if (i < ORDER_SEQUENCE.length - 1) allowed.push(ORDER_SEQUENCE[i + 1]);
    if (status !== "COMPLETED") allowed.push("CANCELLED");
    t[status] = allowed;
  });
  return t;
})();

export const canTransitionOrder = (from: OrderStatus, to: OrderStatus) =>
  ORDER_TRANSITIONS[from]?.includes(to) ?? false;
