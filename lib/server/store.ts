/**
 * In-memory data store, seeded from ./seed.ts.
 *
 * PREVIEW-ONLY PERSISTENCE: state lives in this Node process. It resets on
 * every cold start and is NOT shared between serverless instances. That is
 * fine for a design/flow preview; for real use, replace this module with a
 * database-backed implementation (the service files only touch `db`).
 */
import type { Client } from "@/types/auth";
import type { Quote } from "@/types/quote";
import type { Order } from "@/types/order";
import type { ActivityEntry } from "@/types/admin";
import { clients, quoteRequests, type StoredQuoteRequest } from "./seed";

type Store = {
  clients: Client[];
  quoteRequests: StoredQuoteRequest[];
  quotes: Quote[];
  orders: Order[];
  activity: ActivityEntry[];
};

// Survive Next.js dev hot-reloads by pinning the store to globalThis.
const g = globalThis as unknown as { __attlabStore?: Store };

export const db: Store = (g.__attlabStore ??= {
  clients: structuredClone(clients),
  quoteRequests: structuredClone(quoteRequests),
  quotes: [],
  orders: [],
  activity: [],
});

let counter = 0;
/** Sortable, collision-safe id, e.g. quote_1788765222648_0003 */
export function newId(prefix: string): string {
  counter = (counter + 1) % 10000;
  return `${prefix}_${Date.now()}_${String(counter).padStart(4, "0")}`;
}

export function nextNumber(prefix: string, existing: string[], year: number): string {
  const full = `${prefix}-${year}-`;
  const count = existing.filter((n) => n?.startsWith(full)).length;
  return `${full}${String(count + 1).padStart(4, "0")}`;
}
