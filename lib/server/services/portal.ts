import type { Client } from "@/types/auth";
import type { Dashboard, PortalDocument } from "@/types/portal";
import type { Quote } from "@/types/quote";
import { db } from "../store";

const PENDING = new Set(["DRAFT", "SUBMITTED", "UNDER_REVIEW", "QUOTED", "SENT", "VIEWED"]);
const IN_PRODUCTION = new Set(["ORDER_RECEIVED", "CONFIRMED", "IN_PRODUCTION", "QUALITY_CHECK", "READY", "DISPATCHED"]);

export const quotesForClient = (client: Client): Quote[] => db.quotes.filter((q) => q.clientId === client.id);
const requestsForClient = (client: Client) => db.quoteRequests.filter((r) => r.email === client.email);

export function dashboard(client: Client): Dashboard {
  const quotes = quotesForClient(client);
  return {
    pendingQuotes: quotes.filter((q) => PENDING.has(q.status)).length,
    approvedQuotes: quotes.filter((q) => q.status === "APPROVED").length,
    ordersInProduction: db.orders.filter((o) => o.clientId === client.id && IN_PRODUCTION.has(o.status)).length,
    documents: requestsForClient(client).reduce((n, r) => n + r.documents.length, 0),
    recentQuotes: quotes.slice(-5).reverse(),
  };
}

export function documents(client: Client): PortalDocument[] {
  return requestsForClient(client).flatMap((r) =>
    r.documents.map((d) => ({
      ...d,
      quoteRequestId: r.id,
      quoteRequestNumber: r.requestNumber,
      projectName: r.projectName,
    }))
  );
}
