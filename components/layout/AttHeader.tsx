import Image from "next/image";
import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttThemeToggle } from "@/components/layout/AttThemeToggle";
import { primaryNav } from "@/components/navigation/nav-links";

export function AttHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--att-line)] bg-[var(--att-paper)]/95 backdrop-blur">
      <AttContainer className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="ATTLAB — home" className="flex items-center">
          <Image
            src="/images/att-logo.svg"
            alt="ATTLAB"
            width={110}
            height={28}
            priority
            className="h-7 w-auto"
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
          <Link href="/login" className="att-label hidden sm:inline">
            Login
          </Link>
          <Link
            href="/request-a-quote"
            className="att-button att-button-primary"
          >
            Start a project<span className="att-arrow">→</span>
          </Link>
        </div>
      </AttContainer>
    </header>
  );
}
