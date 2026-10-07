export type Role = "CLIENT" | "STAFF" | "ADMIN";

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

export type OrderStatus =
  | "ORDER_RECEIVED"
  | "CONFIRMED"
  | "IN_PRODUCTION"
  | "QUALITY_CHECK"
  | "READY"
  | "DISPATCHED"
  | "DELIVERED"
  | "COMPLETED";

export type ServiceDivision = "PRINT_LAB" | "VISUAL_LAB" | "IMPACT";
