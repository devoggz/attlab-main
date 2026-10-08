import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { primaryNav } from "@/components/navigation/nav-links";

export function AttFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--att-line)] bg-[var(--att-paper)]">
      <AttContainer className="py-[var(--att-sp-lg)]">
        <div className="flex flex-col gap-[var(--att-sp-lg)] md:flex-row md:items-start md:justify-between">
          <div className="max-w-[26.18rem]">
            <Link
              href="/"
              aria-label="ATTLAB — home"
              className="inline-flex items-center"
            >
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
            <p className="att-body mt-[var(--att-sp-sm)] text-[var(--att-black)]/70">
              An independent creative and production studio. Make it seen. Make
              it real.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="att-label transition-colors hover:text-[var(--att-signal)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/request-a-quote"
              className="att-label transition-colors hover:text-[var(--att-signal)]"
            >
              Start a project
            </Link>
          </nav>
        </div>

        <div className="mt-[var(--att-sp-lg)] flex flex-col gap-2 border-t border-[var(--att-black)]/15 pt-[var(--att-sp-sm)] md:flex-row md:justify-between">
          <p className="att-label">© {year} ATTLAB. All rights reserved.</p>
          <p className="att-label">Kenya &amp; beyond</p>
        </div>
      </AttContainer>
    </footer>
  );
}
