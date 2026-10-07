export type QuoteItem = {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitCost: number;
  markupPercent: number;
  lineTotal: number;
};

export type AdditionalCosts = {
  design: number;
  photography: number;
  video: number;
  finishing: number;
  otherServices: number;
};

export type QuoteStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "QUOTED"
  | "SENT"
  | "VIEWED"
  | "APPROVED"
  | "REJECTED"
  | "EXPIRED"
  | "CANCELLED";

export type Quote = {
  id: string;
  quoteNumber: string;
  quoteRequestId: string;
  clientId: string;
  projectName: string;
  status: QuoteStatus;
  items: QuoteItem[];
  additionalCosts: AdditionalCosts;
  deliveryZoneId: string;
  deliveryCost: number;
  rush: boolean;
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  createdAt: string;
  pricedAt: string | null;
};
