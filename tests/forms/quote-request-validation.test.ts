import { describe, it, expect } from "vitest";
import { quoteRequestDetailsSchema } from "@/lib/validation/quote-request";

// Mirrors lib/server/validation.ts — this is UX
// validation only, but it should still behave correctly since it's
// what a real user hits first (§55: "quote form validation").
describe("quoteRequestDetailsSchema", () => {
  const validInput = {
    organization: "Example Foundation",
    contactPerson: "Jane Doe",
    email: "jane@example.org",
    projectName: "Annual Report",
    description: "A publication communicating our annual impact.",
    deadline: "2026-12-01",
  };

  it("accepts a fully valid submission", () => {
    const result = quoteRequestDetailsSchema.safeParse(validInput);
    expect(result.success).toBe(true);
  });

  it("rejects a missing organization", () => {
    const result = quoteRequestDetailsSchema.safeParse({ ...validInput, organization: "" });
    expect(result.success).toBe(false);
  });

  it("rejects an invalid email", () => {
    const result = quoteRequestDetailsSchema.safeParse({ ...validInput, email: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("rejects a missing deadline", () => {
    const result = quoteRequestDetailsSchema.safeParse({ ...validInput, deadline: "" });
    expect(result.success).toBe(false);
  });

  it("rejects a missing description", () => {
    const result = quoteRequestDetailsSchema.safeParse({ ...validInput, description: "" });
    expect(result.success).toBe(false);
  });

  it("treats optional fields as genuinely optional", () => {
    const result = quoteRequestDetailsSchema.safeParse(validInput);
    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data.phone).toBeUndefined();
      expect(result.data.quantity).toBeUndefined();
    }
  });

  it("trims whitespace-only required fields to empty and rejects them", () => {
    const result = quoteRequestDetailsSchema.safeParse({ ...validInput, projectName: "   " });
    expect(result.success).toBe(false);
  });
});
