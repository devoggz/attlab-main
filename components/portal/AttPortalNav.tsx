"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { usePortal } from "@/components/portal/PortalContext";

const links = [
  { href: "/portal", label: "Dashboard" },
  { href: "/portal/quotes", label: "Quotes" },
  { href: "/portal/orders", label: "Orders" },
  { href: "/portal/documents", label: "Documents" },
  { href: "/portal/profile", label: "Profile" },
];

export function AttPortalNav() {
  const pathname = usePathname();
  const { client, logout } = usePortal();

  return (
    <nav className="border-b border-[var(--att-line)] bg-[var(--att-paper-dim)]">
      <div className="att-container flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex flex-wrap items-center gap-1">
          {links.map((link) => {
            const active =
              link.href === "/portal"
                ? pathname === "/portal"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "att-mono px-3 py-1.5 text-xs uppercase tracking-wide transition-colors",
                  active
                    ? "bg-[var(--att-black)] text-[var(--att-paper)]"
                    : "text-[var(--att-black)]/60 hover:text-[var(--att-black)]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <span className="att-label">{client.organization}</span>
          <button
            type="button"
            onClick={logout}
            className="att-mono text-xs uppercase tracking-wide text-[var(--att-black)]/60 hover:text-[var(--att-signal)]"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}
