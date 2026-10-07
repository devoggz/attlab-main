import { describe, it, expect } from "vitest";
import { canTransitionQuote, canTransitionOrder } from "@/lib/server/state-machines";

describe("quote state machine", () => {
  it("allows the happy path", () => {
    expect(canTransitionQuote("DRAFT", "SUBMITTED")).toBe(true);
    expect(canTransitionQuote("QUOTED", "SENT")).toBe(true);
    expect(canTransitionQuote("VIEWED", "APPROVED")).toBe(true);
  });
  it("blocks skipping steps and leaving terminal states", () => {
    expect(canTransitionQuote("DRAFT", "QUOTED")).toBe(false);
    expect(canTransitionQuote("APPROVED", "REJECTED")).toBe(false);
    expect(canTransitionQuote("CANCELLED", "DRAFT")).toBe(false);
  });
});

describe("order state machine", () => {
  it("moves forward one step at a time", () => {
    expect(canTransitionOrder("ORDER_RECEIVED", "CONFIRMED")).toBe(true);
    expect(canTransitionOrder("ORDER_RECEIVED", "IN_PRODUCTION")).toBe(false);
  });
  it("can cancel until completed", () => {
    expect(canTransitionOrder("READY", "CANCELLED")).toBe(true);
    expect(canTransitionOrder("COMPLETED", "CANCELLED")).toBe(false);
    expect(canTransitionOrder("CANCELLED", "CONFIRMED")).toBe(false);
  });
});
