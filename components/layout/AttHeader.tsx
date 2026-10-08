import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttLogo } from "@/components/layout/AttLogo";
import { AttThemeToggle } from "@/components/layout/AttThemeToggle";
import { AttButton } from "@/components/buttons/AttButton";
import { primaryNav } from "@/components/navigation/nav-links";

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

        <nav className="hidden items-center gap-7 md:flex">
          {primaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="att-label transition-colors hover:text-[var(--att-signal)]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <AttThemeToggle />
          <Link href="/login" className="att-label hidden sm:inline">
            Login
          </Link>
          <AttButton href="/request-a-quote" arrow>
            <span className="sm:hidden">Start</span>
            <span className="hidden sm:inline">Start a project</span>
          </AttButton>
        </div>
      </AttContainer>
    </header>
  );
}
