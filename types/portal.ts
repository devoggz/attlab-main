import type { Quote } from "@/types/quote";
import type { DocumentRef } from "@/types/quote-request";

export type Dashboard = {
  pendingQuotes: number;
  approvedQuotes: number;
  ordersInProduction: number;
  documents: number;
  recentQuotes: Quote[];
};

export type PortalDocument = DocumentRef & {
  quoteRequestId: string;
  quoteRequestNumber: string;
  projectName: string;
};
