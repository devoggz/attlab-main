import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { footerNav } from "@/components/navigation/nav-links";

export function AttFooter() {
  return (
    <footer className="att-on-dark border-t border-[var(--att-paper)]/10">
      <AttContainer className="grid gap-10 py-16 md:grid-cols-[1.618fr_1fr_1fr]">
        <div>
          <p className="att-mono text-lg font-semibold lowercase">
            attlab
            <span className="att-signal-mark" aria-hidden="true" />
          </p>
          <p className="att-body mt-4 max-w-sm text-[var(--att-paper)]/70">
            Advertising. Print. Digital. Film. An independent creative and
            production studio.
          </p>
        </div>

        <div>
          <p className="att-label text-[var(--att-paper)]/50">Studio</p>
          <ul className="mt-4 space-y-2">
            {footerNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="att-body text-[var(--att-paper)]/80 hover:text-[var(--att-signal)]"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="att-label text-[var(--att-paper)]/50">Start</p>
          <ul className="mt-4 space-y-2">
            <li>
              <Link
                href="/request-a-quote"
                className="att-body text-[var(--att-paper)]/80 hover:text-[var(--att-signal)]"
              >
                Send a brief
              </Link>
            </li>
            <li>
              <Link
                href="/login"
                className="att-body text-[var(--att-paper)]/80 hover:text-[var(--att-signal)]"
              >
                Client login
              </Link>
            </li>
          </ul>
        </div>
      </AttContainer>

      <AttContainer className="flex flex-col items-start justify-between gap-2 border-t border-[var(--att-paper)]/10 py-6 sm:flex-row sm:items-center">
        <p className="att-spec text-[var(--att-paper)]/40">
          <span>ATTLAB</span> <span>NAIROBI, KE</span>
        </p>
        <p className="att-spec text-[var(--att-paper)]/40">
          <span>©</span> <span>{new Date().getFullYear()}</span>
        </p>
      </AttContainer>
    </footer>
  );
}
