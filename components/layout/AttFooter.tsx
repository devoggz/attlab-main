import Link from "next/link";
import { AttContainer } from "@/components/layout/AttContainer";
import { AttLogo } from "@/components/layout/AttLogo";
import { primaryNav } from "@/components/navigation/nav-links";

export function AttFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-(--att-line) bg-(--att-paper)">
      <AttContainer className="py-(--att-sp-lg)">
        {/* Logo left · navigation centred · copyright right.
            Equal outer columns keep the nav truly centred on desktop;
            everything stacks on phones. */}
        <div className="grid items-center gap-(--att-sp-md) md:grid-cols-[1fr_auto_1fr]">
          <Link
            href="/"
            aria-label="ATTLAB — home"
            className="inline-flex items-center justify-self-start"
          >
            <AttLogo className="h-7" />
          </Link>

          <nav
            aria-label="Footer"
            className="flex flex-wrap justify-start gap-x-7 gap-y-3 md:justify-center"
          >
            {primaryNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="att-label transition-colors hover:text-(--att-signal)"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="att-label md:justify-self-end md:text-right">
            © {year} Attlab Co. All rights reserved.
          </p>
        </div>
      </AttContainer>
    </footer>
  );
}
