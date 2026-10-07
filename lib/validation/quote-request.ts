import { z } from "zod";

// Mirrors lib/server/validation.ts — this is UX validation only.
// The server-side validator is the source of truth (§33).
export const quoteRequestDetailsSchema = z.object({
  organization: z.string().trim().min(1, "Organisation is required."),
  contactPerson: z.string().trim().min(1, "Contact person is required."),
  email: z.string().trim().email("Enter a valid email address."),
  phone: z.string().trim().optional(),
  projectName: z.string().trim().min(1, "Project name is required."),
  description: z.string().trim().min(1, "A short description is required."),
  quantity: z.string().trim().optional(),
  dimensions: z.string().trim().optional(),
  deadline: z.string().trim().min(1, "Project deadline is required."),
  location: z.string().trim().optional(),
  requirements: z.string().trim().optional(),
});

export type QuoteRequestDetails = z.infer<typeof quoteRequestDetailsSchema>;
