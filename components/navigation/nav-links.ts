// Minimal primary nav (§9) — Work / Services / About / Contact.
// "Services" points at the homepage capability section rather than a
// new aggregator route (§3: don't create a route unless necessary).
export const primaryNav = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

// Fuller link set for the footer, where a denser list reads as
// reference rather than clutter — keeps every existing route
// reachable without it living in the header.
export const footerNav = [
  { label: "Print", href: "/print-lab" },
  { label: "Digital & Film", href: "/visual-lab" },
  { label: "Impact", href: "/impact" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
