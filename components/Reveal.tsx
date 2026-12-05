"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { fade, settle } from "@/lib/motion";

// Content eases up into place the first time it scrolls into view, then stays put.
// The travel is short (24px) and critically damped, so it reads as arrival, not as
// decoration. With reduced motion it is a plain fade with no travel.
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={reduce ? fade : { ...settle, visualDuration: 0.6, delay }}
    >
      {children}
    </Tag>
  );
}
