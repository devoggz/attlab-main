import type { Overview } from "@/types/admin";
import { db } from "../store";

const OPEN_QUOTE = new Set(["DRAFT", "SUBMITTED", "UNDER_REVIEW", "QUOTED", "SENT", "VIEWED"]);
const IN_PRODUCTION = new Set(["ORDER_RECEIVED", "CONFIRMED", "IN_PRODUCTION", "QUALITY_CHECK", "READY", "DISPATCHED"]);
const ACTIVE_ORDER = new Set([...IN_PRODUCTION, "DELIVERED"]);

export function overview(): Overview {
  const now = new Date();
  const weekAgo = now.getTime() - 7 * 24 * 60 * 60 * 1000;
  const monthStart = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), 1);

  const o: Overview = { openQuotes: 0, activeOrders: 0, ordersInProduction: 0, deliveriesThisWeek: 0, monthlyRevenue: 0 };

  for (const q of db.quotes) if (OPEN_QUOTE.has(q.status)) o.openQuotes++;

  for (const order of db.orders) {
    const created = new Date(order.createdAt).getTime();
    if (ACTIVE_ORDER.has(order.status)) o.activeOrders++;
    if (IN_PRODUCTION.has(order.status)) o.ordersInProduction++;
    if ((order.status === "DELIVERED" || order.status === "COMPLETED") && created > weekAgo) o.deliveriesThisWeek++;
    if (order.status !== "CANCELLED" && created >= monthStart) o.monthlyRevenue += order.total;
  }
  return o;
}
