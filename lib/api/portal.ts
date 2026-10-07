import { ApiError } from "@/lib/api/client";
import { API_BASE_URL } from "@/lib/api/base";
import type { Dashboard, PortalDocument } from "@/types/portal";
import type { Quote } from "@/types/quote";


async function authedGet<T>(path: string, token: string): Promise<T> {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  const json = await res.json().catch(() => null);

  if (!res.ok) {
    throw new ApiError(
      res.status,
      json?.error?.code ?? "UNKNOWN_ERROR",
      json?.error?.message ?? "Could not load portal data."
    );
  }
  return json.data as T;
}

export const getDashboard = (token: string) =>
  authedGet<Dashboard>("/api/portal/dashboard", token);

export const getPortalQuotes = (token: string) =>
  authedGet<Quote[]>("/api/portal/quotes", token);

export const getPortalDocuments = (token: string) =>
  authedGet<PortalDocument[]>("/api/portal/documents", token);
