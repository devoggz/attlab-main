import Link from "next/link";
import { cn } from "@/lib/utils/cn";

/**
 * Pill button. Visual styling lives in globals.css (.att-button*) so the
 * on-dark overrides (.att-on-dark) keep working.
 *
 *  primary — filled; hover turns signal red
 *  ghost   — outline; hover darkens the border (alias: "secondary")
 *
 * Arrow: collapsed to zero width and transparent at rest. It slides in on
 * hover and keyboard focus only. Every arrow utility is !important so the
 * .att-arrow rules in globals.css can't keep it visible.
 */
type Variant = "primary" | "secondary" | "ghost";

type BaseProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  /** Trailing "→", revealed on hover. Off by default. Turn on for marketing
   * CTAs ("START A PROJECT →" rather than "Learn more"); leave off for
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
    "att-button group",
    variant === "primary" ? "att-button-primary" : "att-button-secondary",
    // Compact sizing — tweak these values to taste.
    "gap-0! px-5! py-2.5! text-[0.78rem]! leading-none! md:px-6! md:py-3!",
    className,
  );

  const content = (
    <>
      {children}
      {arrow && (
        <span
          aria-hidden="true"
          className={cn(
            "att-arrow inline-block overflow-hidden whitespace-nowrap",
            // hidden at rest
            "ml-0! w-0! -translate-x-2! opacity-0!",
            "transition-all duration-300 ease-out motion-reduce:transition-none",
            // revealed on hover / keyboard focus
            "group-hover:ml-2! group-hover:w-[1em]! group-hover:translate-x-0! group-hover:opacity-100!",
            "group-focus-visible:ml-2! group-focus-visible:w-[1em]! group-focus-visible:translate-x-0! group-focus-visible:opacity-100!",
          )}
        >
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
