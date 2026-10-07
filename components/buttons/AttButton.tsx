import Link from "next/link";
import { cn } from "@/lib/utils/cn";

/**
 * Pill button. Visual styling lives in globals.css (.att-button*) so the
 * on-dark overrides (.att-on-dark) keep working.
 *
 *  primary — filled; hover turns signal red
 *  ghost   — outline; hover darkens the border (alias: "secondary")
 */
type Variant = "primary" | "secondary" | "ghost";

type BaseProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  /** Trailing "→" — off by default. Turn on for marketing CTAs
   * ("START A PROJECT →" rather than "Learn more"); leave off for
   * transactional/form actions in the portal, admin, and quote flow. */
  arrow?: boolean;
};

type ButtonAsLink = BaseProps & {
  href: string;
  onClick?: never;
};

type ButtonAsButton = BaseProps & {
  href?: never;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function AttButton(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", className, children, arrow = false } = props;
  const classes = cn(
    "att-button",
    variant === "primary" ? "att-button-primary" : "att-button-secondary",
    className,
  );

  const content = (
    <>
      {children}
      {arrow && (
        <span aria-hidden="true" className="att-arrow">
          →
        </span>
      )}
    </>
  );

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={classes}>
        {content}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button
      type={buttonProps.type ?? "button"}
      onClick={buttonProps.onClick}
      disabled={buttonProps.disabled}
      className={classes}
    >
      {content}
    </button>
  );
}
