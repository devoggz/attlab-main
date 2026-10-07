import type { Order, OrderStatus } from "@/types/order";
import type { ActivityEntry } from "@/types/admin";
import type { Quote, QuoteStatus } from "@/types/quote";
import { HttpError } from "../errors";
import { db, newId, nextNumber } from "../store";
import { canTransitionOrder } from "../state-machines";
import { advanceQuote, getQuote } from "./quotes";

function log(entityType: "quote" | "order", entityId: string, action: string, detail: string) {
  db.activity.push({
    id: newId(entityType),
    entityType,
    entityId,
    action,
    detail,
    createdAt: new Date().toISOString(),
  });
}

const notActionable = () =>
  new HttpError(409, "QUOTE_NOT_ACTIONABLE", "This quote isn't in a state that can be approved or rejected.");

const APPROVAL_PATH: QuoteStatus[] = ["QUOTED", "SENT", "VIEWED", "APPROVED"];
const REJECTION_PATH: QuoteStatus[] = ["QUOTED", "SENT", "VIEWED", "REJECTED"];

/** Walk a quote from its current status to the end of `path`, one legal step at a time. */
function advanceAlong(quote: Quote, path: QuoteStatus[]) {
  const i = path.indexOf(quote.status);
  if (i === -1 || i === path.length - 1) throw notActionable();
  advanceQuote(quote, path.slice(i + 1), notActionable);
}

function ownedQuote(quoteId: string, clientId: string): Quote {
  const quote = getQuote(quoteId);
  if (quote.clientId !== clientId) {
    throw new HttpError(403, "FORBIDDEN", "This quote doesn't belong to your account.");
  }
  return quote;
}

/**
 * Client approves a quote → Order created. A client can act on a quote from
 * QUOTED/SENT/VIEWED; intermediate steps are walked automatically.
 *
 * Fix vs. the Go version: ownership is checked BEFORE the "already approved"
 * short-circuit, so a client can't read another client's order by approving
 * its quote ID.
 */
export function approveQuote(quoteId: string, clientId: string): Order {
  const quote = ownedQuote(quoteId, clientId);

  const existing = db.orders.find((o) => o.quoteId === quote.id);
  if (existing) return existing;

  advanceAlong(quote, APPROVAL_PATH);
  log("quote", quote.id, "quote_approved", "Quote approved by client");

  const now = new Date();
  const order: Order = {
    id: newId("order"),
    orderNumber: nextNumber("ORD", db.orders.map((o) => o.orderNumber), now.getUTCFullYear()),
    quoteId: quote.id,
    clientId: quote.clientId,
    projectName: quote.projectName,
    status: "ORDER_RECEIVED",
    items: quote.items,
    total: quote.total,
    documents: [],
    createdAt: now.toISOString(),
  };
  db.orders.push(order);
  log("order", order.id, "order_created", `Order created from ${quote.quoteNumber}`);
  return order;
}

export function rejectQuote(quoteId: string, clientId: string): Quote {
  const quote = ownedQuote(quoteId, clientId);
  advanceAlong(quote, REJECTION_PATH);
  log("quote", quote.id, "quote_rejected", "Quote rejected by client");
  return quote;
}

export const listOrders = () => db.orders;
export const listOrdersByClient = (clientId: string) => db.orders.filter((o) => o.clientId === clientId);

export function getOrder(id: string): Order | null {
  return db.orders.find((o) => o.id === id) ?? null;
}

export const orderActivity = (orderId: string): ActivityEntry[] =>
  db.activity.filter((a) => a.entityType === "order" && a.entityId === orderId);

export function advanceOrder(orderId: string, status: OrderStatus): Order {
  const order = getOrder(orderId);
  if (!order) throw new HttpError(404, "ORDER_NOT_FOUND", "No order matches that ID.");
  if (!canTransitionOrder(order.status, status)) {
    throw new HttpError(409, "INVALID_STATUS_TRANSITION", "That status change isn't allowed from the order's current status.");
  }
  order.status = status;
  log("order", order.id, "order_status_changed", `Status changed to ${status}`);
  return order;
}
