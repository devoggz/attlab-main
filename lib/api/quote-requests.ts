import { ApiError } from "@/lib/api/client";
import { API_BASE_URL } from "@/lib/api/base";
import type { QuoteRequest } from "@/types/quote-request";


export type QuoteRequestInput = {
  whatAreWeMaking: string;
  organization: string;
  contactPerson: string;
  email: string;
  phone?: string;
  projectName: string;
  description: string;
  quantity?: string;
  dimensions?: string;
  deadline: string;
  location?: string;
  requirements?: string;
  documents: File[];
};

export type FieldError = { field: string; message: string };

export class QuoteRequestValidationError extends Error {
  fields: FieldError[];
  constructor(fields: FieldError[]) {
    super("Validation failed");
    this.name = "QuoteRequestValidationError";
    this.fields = fields;
  }
}

/**
 * POST /api/quote-requests — multipart/form-data, so this bypasses the
 * JSON-only apiRequest() helper and builds FormData directly.
 */
export async function submitQuoteRequest(
  input: QuoteRequestInput
): Promise<QuoteRequest> {
  const form = new FormData();
  form.set("whatAreWeMaking", input.whatAreWeMaking);
  form.set("organization", input.organization);
  form.set("contactPerson", input.contactPerson);
  form.set("email", input.email);
  form.set("phone", input.phone ?? "");
  form.set("projectName", input.projectName);
  form.set("description", input.description);
  form.set("quantity", input.quantity ?? "");
  form.set("dimensions", input.dimensions ?? "");
  form.set("deadline", input.deadline);
  form.set("location", input.location ?? "");
  form.set("requirements", input.requirements ?? "");
  for (const file of input.documents) {
    form.append("documents", file);
  }

  const res = await fetch(`${API_BASE_URL}/api/quote-requests`, {
    method: "POST",
    body: form,
  });

  const json = await res.json().catch(() => null);

  if (!res.ok) {
    if (res.status === 422 && json?.error?.fields) {
      throw new QuoteRequestValidationError(json.error.fields);
    }
    throw new ApiError(
      res.status,
      json?.error?.code ?? "UNKNOWN_ERROR",
      json?.error?.message ?? "Could not submit the quote request."
    );
  }

  return json.data as QuoteRequest;
}

/** GET /api/quote-requests/:id — used by the confirmation experience. */
export async function getQuoteRequest(id: string): Promise<QuoteRequest | null> {
  const res = await fetch(`${API_BASE_URL}/api/quote-requests/${id}`, {
    cache: "no-store",
  });
  if (res.status === 404) return null;
  const json = await res.json();
  if (!res.ok) {
    throw new ApiError(res.status, json?.error?.code ?? "UNKNOWN_ERROR", json?.error?.message ?? "Could not load the request.");
  }
  return json.data as QuoteRequest;
}
