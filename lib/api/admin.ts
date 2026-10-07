import { ApiError } from "@/lib/api/client";
import { API_BASE_URL } from "@/lib/api/base";
import type { StaffSession } from "@/types/staff";
import type { Overview, Product, PricingRule, DeliveryZone } from "@/types/admin";
import type { Client } from "@/types/auth";
import type { QuoteRequest } from "@/types/quote-request";
import type { Quote } from "@/types/quote";
import type { Order } from "@/types/order";


async function staffRequest<T>(
  path: string,
  token: string,
  init?: RequestInit
): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    ...init,
    headers: { Authorization: `Bearer ${token}`, ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      res.status,
      json?.error?.code ?? "UNKNOWN_ERROR",
      json?.error?.message ?? "Something went wrong."
    );
  }
  return json.data as T;
}

/** POST /api/auth/login — same endpoint as client login; returns a staff identity if the email matches a seeded staff account. */
export async function adminLogin(email: string): Promise<StaffSession> {
  const res = await fetch(`${API_BASE_URL}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      res.status,
      json?.error?.code ?? "UNKNOWN_ERROR",
      json?.error?.message ?? "Could not sign in."
    );
  }
  if (!json.data.staff) {
    throw new ApiError(403, "NOT_STAFF", "That account doesn't have staff access.");
  }
  return { token: json.data.token, staff: json.data.staff };
}

export const getOverview = (token: string) =>
  staffRequest<Overview>("/api/admin/overview", token);

export const getAdminClients = (token: string) =>
  staffRequest<Client[]>("/api/admin/clients", token);

export const getAdminQuoteRequests = (token: string) =>
  staffRequest<QuoteRequest[]>("/api/admin/quote-requests", token);

export const getAdminQuotes = (token: string) =>
  staffRequest<Quote[]>("/api/admin/quotes", token);

export const getAdminOrders = (token: string) =>
  staffRequest<Order[]>("/api/orders", token);

export const getProducts = (token: string) =>
  staffRequest<Product[]>("/api/products", token);

export const getPricingRules = (token: string) =>
  staffRequest<PricingRule[]>("/api/pricing-rules", token);

export const getDeliveryZones = (token: string) =>
  staffRequest<DeliveryZone[]>("/api/delivery-zones", token);

export const convertRequest = (requestId: string, token: string) =>
  staffRequest<Quote>(`/api/quote-requests/${requestId}/convert`, token, { method: "POST" });

export type PriceLineInput = { productId: string; quantity: number };
export type PriceQuoteInput = {
  lines: PriceLineInput[];
  additionalCosts?: {
    design?: number;
    photography?: number;
    video?: number;
    finishing?: number;
    otherServices?: number;
  };
  deliveryZoneId?: string;
  rush?: boolean;
};

export const priceQuote = (quoteId: string, input: PriceQuoteInput, token: string) =>
  staffRequest<Quote>(`/api/quotes/${quoteId}/price`, token, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

export const sendQuote = (quoteId: string, token: string) =>
  staffRequest<Quote>(`/api/quotes/${quoteId}/send`, token, { method: "POST" });

export const advanceOrder = (orderId: string, status: string, token: string) =>
  staffRequest<Order>(`/api/orders/${orderId}/advance`, token, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

/** GET /api/orders/:id — returns the order plus its activity log. */
export async function getAdminOrder(
  orderId: string,
  token: string
): Promise<{ data: Order; activity: import("@/types/admin").ActivityEntry[] }> {
  const res = await fetch(`${API_BASE_URL}/api/orders/${orderId}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const json = await res.json().catch(() => null);
  if (!res.ok) {
    throw new ApiError(
      res.status,
      json?.error?.code ?? "UNKNOWN_ERROR",
      json?.error?.message ?? "Could not load order."
    );
  }
  return { data: json.data as Order, activity: json.activity ?? [] };
}
