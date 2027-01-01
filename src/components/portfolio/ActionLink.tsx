import type { ReactNode } from "react";

interface ActionLinkProps {
  readonly href: string;
  readonly children: ReactNode;
  readonly variant?: "primary" | "quiet";
  /** Spoken name when the visible text alone would be ambiguous. It must start with that text. */
  readonly accessibleName?: string;
}

export function ActionLink({ href, children, variant = "quiet", accessibleName }: ActionLinkProps): React.JSX.Element {
  const external = href.startsWith("https:");
  return (
    <a
      className={`button button--${variant}`}
      href={href}
      aria-label={accessibleName}
      rel={external ? "noreferrer" : undefined}
      target={external ? "_blank" : undefined}
      download={href.endsWith(".pdf") ? "" : undefined}
    >
      {children}
      {external ? <span className="button__arrow" aria-hidden="true">↗</span> : null}
    </a>
  );
}
