"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { nav } from "@/data/site";
import { spring, springQuick } from "@/lib/motion";

export function Header() {
  const pathname = usePathname();
  // The menu remembers the page it was opened on, so it closes on navigation.
  const [openOn, setOpenOn] = useState<string | null>(null);
  const open = openOn === pathname;
  const setOpen = (next: (v: boolean) => boolean) => setOpenOn(next(open) ? pathname : null);

  return (
    <header
      className="material-bar sticky top-0 z-40"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) setOpenOn(null);
      }}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link href="/" className="font-display text-2xl text-moss" aria-label="La Casa Decors, home">
          La Casa
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8 text-[0.95rem]">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    className={`py-2 transition-colors hover:text-moss ${active ? "text-moss underline decoration-brass decoration-2 underline-offset-8" : "text-ink/75"}`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* 44 x 44 hit area; the two bars turn into a cross on a spring, so a
            second tap mid-animation simply reverses it from where it is. */}
        <button
          type="button"
          className="press -mr-2.5 flex size-11 items-center justify-center rounded-full md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
          <span className="relative block h-4 w-6" aria-hidden="true">
            <motion.span
              className="absolute top-0 left-0 block h-[1.6px] w-6 rounded-full bg-current"
              initial={false}
              animate={open ? { y: 7, rotate: 45 } : { y: 3, rotate: 0 }}
              transition={springQuick}
            />
            <motion.span
              className="absolute top-0 left-0 block h-[1.6px] w-6 rounded-full bg-current"
              initial={false}
              animate={open ? { y: 7, rotate: -45 } : { y: 11, rotate: 0 }}
              transition={springQuick}
            />
          </span>
        </button>
      </div>

      {/* The menu unfolds from the header that holds its button, and folds back the same way. */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Main"
            className="overflow-hidden md:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={spring}
          >
            <ul className="px-5 pt-2 pb-6">
              {nav.map((item, i) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <motion.li
                    key={item.href}
                    initial={{ y: -8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ ...spring, delay: open ? i * 0.025 : 0 }}
                  >
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`press-soft font-display block origin-left py-2.5 text-3xl ${active ? "text-sisau" : "text-moss"}`}
                    >
                      {item.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
