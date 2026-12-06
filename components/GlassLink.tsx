"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { GlassButton } from "@/components/liquid-glass";

// GlassButton's asChild needs its child to be a real element, but an element made in a
// server component reaches the client as a lazy reference and Children.only throws.
// Building the link here, on the client, gives it a real one. Use this from server pages.
export function GlassLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
}) {
  const look = variant === "primary" ? "bg-moss text-paper" : "border border-moss/25 bg-paper text-moss";
  const internal = href.startsWith("/");
  return (
    <GlassButton asChild material="tinted" size="lg" className={look}>
      {internal ? <Link href={href}>{children}</Link> : <a href={href}>{children}</a>}
    </GlassButton>
  );
}
