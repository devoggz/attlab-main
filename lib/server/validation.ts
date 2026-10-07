/** Server-side quote-request validation, ported from the former Go backend. */
import { WHAT_ARE_WE_MAKING_OPTIONS } from "@/types/quote-request";
import type { FieldError } from "./errors";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type QuoteRequestFields = {
  whatAreWeMaking: string;
  organization: string;
  contactPerson: string;
  email: string;
  phone: string;
  projectName: string;
  description: string;
  quantity: string;
  dimensions: string;
  deadline: string;
  location: string;
  requirements: string;
};

export function validateQuoteRequest(qr: QuoteRequestFields): FieldError[] {
  const errs: FieldError[] = [];
  const req = (field: keyof QuoteRequestFields, message: string) => {
    if (qr[field].trim() === "") errs.push({ field, message });
  };

  req("whatAreWeMaking", "Tell us what we're making.");
  req("organization", "Organisation is required.");
  req("contactPerson", "Contact person is required.");
  req("email", "Email is required.");
  req("projectName", "Project name is required.");
  req("description", "A short description is required.");
  req("deadline", "Project deadline is required.");

  if (qr.email && !EMAIL.test(qr.email)) errs.push({ field: "email", message: "Enter a valid email address." });
  if (qr.whatAreWeMaking && !(WHAT_ARE_WE_MAKING_OPTIONS as readonly string[]).includes(qr.whatAreWeMaking)) {
    errs.push({ field: "whatAreWeMaking", message: "Choose one of the listed options." });
  }
  return errs;
}

/** Same allow-list and cap the Go storage layer enforced. */
export const ALLOWED_EXTENSIONS = [".pdf", ".doc", ".docx", ".xls", ".xlsx", ".jpg", ".jpeg", ".png", ".zip"];
export const MAX_FILE_BYTES = 25 * 1024 * 1024;
