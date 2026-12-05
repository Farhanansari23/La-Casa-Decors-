"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { nav } from "@/data/site";
import { fade, settle, snappy } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  const reduce = useReducedMotion();
  // The menu remembers the page it was opened on, so it closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: (v: boolean) => boolean) => setOpenOn(next(open) ? pathname : null);

  // The scroll-edge shadow only appears once content is actually under the bar.
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 4));

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpenOn(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="material material-edge sticky top-0 z-40" data-scrolled={scrolled || open}>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="press font-display text-2xl text-moss" aria-label="La Casa Decors, home">
          La Casa
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-1 text-[0.95rem]">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`press relative isolate block rounded-full px-4 py-2 hover:text-moss ${active ? "text-moss" : "text-ink/75"}`}
                  >
                    {active && (
                      // The current-page marker glides between items instead of jumping.
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-0 -z-10 rounded-full bg-stone"
                        transition={reduce ? { duration: 0 } : settle}
                        aria-hidden="true"
                      />
                    )}
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className="press -mr-2.5 grid size-11 place-items-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
            {/* The two bars rotate into a cross, so the button shows where it is going. */}
            <motion.line
              x1="4" x2="20" y1="12" y2="12"
              initial={false}
              animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -4 }}
              transition={reduce ? { duration: 0 } : snappy}
              style={{ originX: "50%", originY: "50%" }}
            />
            <motion.line
              x1="4" x2="20" y1="12" y2="12"
              initial={false}
              animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 4 }}
              transition={reduce ? { duration: 0 } : snappy}
              style={{ originX: "50%", originY: "50%" }}
            />
          </svg>
        </button>
      </div>

      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            className="overflow-hidden md:hidden"
            initial={reduce ? { opacity: 0 } : { height: 0 }}
            animate={reduce ? { opacity: 1 } : { height: "auto" }}
            exit={reduce ? { opacity: 0 } : { height: 0 }}
            transition={reduce ? fade : settle}
          >
            <ul className="px-5 pt-2 pb-6">
              {nav.map((item, i) => (
                <motion.li
                  key={item.href}
                  initial={reduce ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.12 } }}
                  transition={{ ...snappy, delay: reduce ? 0 : 0.04 + i * 0.035 }}
                >
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href || pathname.startsWith(`${item.href}/`) ? "page" : undefined}
                    className="press font-display block origin-left py-2 text-4xl text-moss aria-[current=page]:text-sisau"
                  >
                    {item.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
