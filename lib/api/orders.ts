import { ApiError } from "@/lib/api/client";
import { API_BASE_URL } from "@/lib/api/base";
import type { Order } from "@/types/order";
import type { Quote } from "@/types/quote";


async function authedRequest<T>(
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

/** POST /api/quotes/:id/approve — creates the Order. */
export const approveQuote = (quoteId: string, token: string) =>
  authedRequest<Order>(`/api/quotes/${quoteId}/approve`, token, { method: "POST" });

/** POST /api/quotes/:id/reject */
export const rejectQuote = (quoteId: string, token: string) =>
  authedRequest<Quote>(`/api/quotes/${quoteId}/reject`, token, { method: "POST" });

/** GET /api/portal/orders */
export const getPortalOrders = (token: string) =>
  authedRequest<Order[]>("/api/portal/orders", token);

/** GET /api/portal/orders/:id */
export const getPortalOrder = (id: string, token: string) =>
  authedRequest<Order>(`/api/portal/orders/${id}`, token);
