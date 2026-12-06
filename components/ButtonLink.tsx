import Link from "next/link";
import type { ReactNode } from "react";

// A solid pill link for actions inside the page (see .btn in globals.css for why it is not glass).
export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const className = `btn press ${variant === "primary" ? "bg-moss text-paper hover:bg-moss/90" : "border border-moss/25 bg-paper text-moss hover:border-moss/50"}`;
  return href.startsWith("/") ? (
    <Link href={href} className={className}>
      {children}
    </Link>
  ) : (
    <a href={href} className={className}>
      {children}
    </a>
  );
}
