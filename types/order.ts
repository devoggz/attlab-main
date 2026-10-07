import type { QuoteItem } from "@/types/quote";
import type { DocumentRef } from "@/types/quote-request";

export type OrderStatus =
  | "ORDER_RECEIVED"
  | "CONFIRMED"
  | "IN_PRODUCTION"
  | "QUALITY_CHECK"
  | "READY"
  | "DISPATCHED"
  | "DELIVERED"
  | "COMPLETED"
  | "CANCELLED";

export type Order = {
  id: string;
  orderNumber: string;
  quoteId: string;
  clientId: string;
  projectName: string;
  status: OrderStatus;
  items: QuoteItem[];
  total: number;
  documents: DocumentRef[];
  createdAt: string;
};

export const ORDER_STEP_INDEX: Record<string, number> = {
  ORDER_RECEIVED: 0,
  CONFIRMED: 1,
  IN_PRODUCTION: 2,
  QUALITY_CHECK: 3,
  READY: 4,
  DISPATCHED: 5,
  DELIVERED: 6,
  COMPLETED: 7,
};
