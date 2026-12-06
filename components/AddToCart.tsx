"use client";

import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { addToCart, cartTotals, useCart } from "@/lib/cart";
import { fade, snappy } from "@/lib/motion";
import { GlassButton } from "@/components/liquid-glass";

export function AddToCart({ slug }: { slug: string }) {
  const cart = useCart();
  const reduce = useReducedMotion();
  const qty = cart.find((l) => l.product.slug === slug)?.qty ?? 0;

  return (
    <>
      <button type="button" onClick={() => addToCart(slug)} className="btn press bg-moss text-paper hover:bg-moss/90">
        Add to cart
      </button>
      <AnimatePresence initial={false}>
        {qty > 0 && (
          <motion.span
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={reduce ? fade : snappy}
            className="self-center"
          >
            <Link href="/cart" className="underline decoration-brass underline-offset-4" aria-live="polite">
              {qty} in your cart, view cart
            </Link>
          </motion.span>
        )}
      </AnimatePresence>
    </>
  );
}

export function CartLink() {
  const count = cartTotals(useCart()).count;
  const reduce = useReducedMotion();
  return (
    // The count sits beside the glass, not inside it, so the glass only carries the icon.
    <span className="relative">
    <GlassButton asChild size="lg" className="w-12 !px-0 text-moss">
    <Link href="/cart" aria-label={count ? `Cart, ${count} item${count === 1 ? "" : "s"}` : "Cart, empty"}>
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1.2 11.1a1 1 0 0 1-1 .9H7.2a1 1 0 0 1-1-.9L5 8Z" />
        <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
      </svg>
    </Link>
    </GlassButton>
      <AnimatePresence initial={false}>
        {count > 0 && (
          <motion.span
            key={count}
            initial={reduce ? { opacity: 0 } : { scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={reduce ? fade : snappy}
            className="pointer-events-none absolute -top-1 -right-1 z-10 grid min-w-5 place-items-center rounded-full bg-brass px-1 text-xs font-medium text-ink"
            aria-hidden="true"
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </span>
  );
}
