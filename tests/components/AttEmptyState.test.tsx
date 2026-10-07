import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AttEmptyState } from "@/components/status/AttEmptyState";

describe("AttEmptyState", () => {
  it("renders the title", () => {
    render(<AttEmptyState title="No orders yet" />);
    expect(screen.getByText("No orders yet")).toBeInTheDocument();
  });

  it("renders an optional description when given", () => {
    render(<AttEmptyState title="No orders yet" description="Check back later." />);
    expect(screen.getByText("Check back later.")).toBeInTheDocument();
  });

  it("omits the description when not given", () => {
    render(<AttEmptyState title="No orders yet" />);
    expect(screen.queryByText("Check back later.")).not.toBeInTheDocument();
  });

  it("renders an optional eyebrow when given", () => {
    render(<AttEmptyState eyebrow="COMING SOON" title="No orders yet" />);
    expect(screen.getByText("COMING SOON")).toBeInTheDocument();
  });
});
