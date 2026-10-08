import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttThemeToggle } from "@/components/layout/AttThemeToggle";
import { AttButton } from "@/components/buttons/AttButton";
import { primaryNav } from "@/components/navigation/nav-links";

export function AttHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--att-line)] bg-[var(--att-paper)]/95 backdrop-blur">
      <AttContainer className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="ATTLAB — home" className="flex items-center">
          {/* Plain <img>: SVGs aren't optimised by next/image, and this avoids
              its aspect-ratio warning. */}
          {/* Light mode logo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/att-logo.svg"
            alt="ATTLAB"
            height={28}
            className="block h-7 w-auto dark:hidden"
          />
          {/* Dark mode logo */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/att-logo-dark.svg"
            alt=""
            aria-hidden="true"
            height={28}
            className="hidden h-7 w-auto dark:block"
          />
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

        <div className="flex items-center gap-3">
          <AttThemeToggle />
          {/* <Link href="/login" className="att-label hidden sm:inline">
            Login
          </Link> */}
          <AttButton href="/request-a-quote" arrow>
            Start a project
          </AttButton>
        </div>
      </AttContainer>
    </header>
  );
}
