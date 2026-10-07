"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";
import { useAdmin } from "@/components/admin/AdminContext";

const links = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/quotes", label: "Quotes" },
  { href: "/admin/clients", label: "Clients" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/production", label: "Production" },
  { href: "/admin/projects", label: "Projects" },
  { href: "/admin/documents", label: "Documents" },
  { href: "/admin/settings", label: "Settings" },
];

export function AttAdminNav() {
  const pathname = usePathname();
  const { staff, logout } = useAdmin();

  return (
    <nav className="border-b border-[var(--att-line)] bg-[var(--att-black)] text-[var(--att-paper)]">
      <div className="att-container flex flex-wrap items-center justify-between gap-4 py-4">
        <div className="flex flex-wrap items-center gap-1">
          <span className="att-mono mr-4 text-xs uppercase tracking-wide text-[var(--att-signal)]">
            ADMIN
          </span>
          {links.map((link) => {
            const active =
              link.href === "/admin" ? pathname === "/admin" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "att-mono px-3 py-1.5 text-xs uppercase tracking-wide transition-colors",
                  active
                    ? "bg-[var(--att-paper)] text-[var(--att-black)]"
                    : "text-[var(--att-paper)]/60 hover:text-[var(--att-paper)]"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </div>
        <div className="flex items-center gap-3">
          <span className="att-label text-[var(--att-paper)]/50">
            {staff.name} · {staff.role}
          </span>
          <button
            type="button"
            onClick={logout}
            className="att-mono text-xs uppercase tracking-wide text-[var(--att-paper)]/60 hover:text-[var(--att-signal)]"
          >
            Sign out
          </button>
        </div>
      </div>
    </nav>
  );
}
