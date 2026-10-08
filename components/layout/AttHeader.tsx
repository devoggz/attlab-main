import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttLogo } from "@/components/layout/AttLogo";
import { AttThemeToggle } from "@/components/layout/AttThemeToggle";
import { AttMenu } from "@/components/layout/AttMenu";

export function AttHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--att-line)] bg-[var(--att-paper)]/95 backdrop-blur">
      <AttContainer className="flex h-14 items-center justify-between gap-3 md:h-16">
        <Link
          href="/"
          aria-label="ATTLAB — home"
          className="flex shrink-0 items-center"
        >
          <AttLogo className="h-6 md:h-7" />
        </Link>

        <div className="flex items-center gap-1 sm:gap-2">
          <AttThemeToggle />
          <AttMenu />
        </div>
      </AttContainer>
    </header>
  );
}
