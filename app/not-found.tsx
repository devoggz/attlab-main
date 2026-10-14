import type { Metadata } from "next";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttSection } from "@/components/layout/AttSection";
import { AttButton } from "@/components/buttons/AttButton";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <AttSection>
      <AttContainer>
        <p className="att-eyebrow mb-3">404 / NOT FOUND</p>
        <h1 className="att-display">Page not in production.</h1>
        <p className="att-body mt-5 max-w-md text-lg">
          This page doesn&apos;t exist, or hasn&apos;t been built yet.
        </p>
        <div className="mt-8">
          <AttButton href="/">Back to homepage</AttButton>
        </div>
      </AttContainer>
    </AttSection>
  );
}
