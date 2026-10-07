import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { AttStatus } from "@/components/status/AttStatus";

describe("AttStatus", () => {
  it("renders the status label, replacing underscores with spaces", () => {
    render(<AttStatus status="UNDER_REVIEW" />);
    expect(screen.getByText(/under review/i)).toBeInTheDocument();
  });

  it("renders a known status without crashing", () => {
    render(<AttStatus status="APPROVED" />);
    expect(screen.getByText(/approved/i)).toBeInTheDocument();
  });

  it("falls back gracefully for an unrecognised status", () => {
    render(<AttStatus status="SOMETHING_NEW" />);
    expect(screen.getByText(/something new/i)).toBeInTheDocument();
  });
});
