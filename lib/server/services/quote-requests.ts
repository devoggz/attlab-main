import type { DocumentRef } from "@/types/quote-request";
import { HttpError } from "../errors";
import { db, newId, nextNumber } from "../store";
import type { StoredQuoteRequest } from "../seed";
import { validateQuoteRequest, type QuoteRequestFields } from "../validation";
import { findOrCreateClient } from "./clients";

export function submitQuoteRequest(fields: QuoteRequestFields, documents: DocumentRef[]): StoredQuoteRequest {
  const errors = validateQuoteRequest(fields);
  if (errors.length) {
    throw new HttpError(422, "VALIDATION_ERROR", "Please fix the highlighted fields.", errors);
  }

  const client = findOrCreateClient(fields.organization, fields.contactPerson, fields.email, fields.phone);
  const now = new Date();

  const qr: StoredQuoteRequest = {
    ...fields,
    id: newId("qr"),
    requestNumber: nextNumber("REQ", db.quoteRequests.map((r) => r.requestNumber), now.getUTCFullYear()),
    documents,
    clientId: client.id,
    status: "SUBMITTED",
    submittedAt: now.toISOString(),
  };
  db.quoteRequests.push(qr);
  return qr;
}

export const getQuoteRequest = (id: string) => db.quoteRequests.find((r) => r.id === id) ?? null;
export const listQuoteRequests = () => db.quoteRequests;
