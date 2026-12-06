"use client";

import { useSyncExternalStore } from "react";
import { getProduct, type Product } from "@/data/products";

// The cart lives in localStorage, so it survives reloads and stays in step across tabs.
const KEY = "lacasa-cart";
const EMPTY: CartLine[] = [];

type Stored = { slug: string; qty: number };
export type CartLine = { product: Product; qty: number };

const listeners = new Set<() => void>();
let raw: string | null = null;
let lines: CartLine[] = EMPTY;

function read(): CartLine[] {
  const next = localStorage.getItem(KEY);
  if (next === raw) return lines; // same snapshot object, or React re-renders forever
  raw = next;
  try {
    const stored = JSON.parse(next ?? "[]") as Stored[];
    // Drop anything no longer in the catalogue and clamp quantities from a hand-edited store.
    lines = stored.flatMap(({ slug, qty }) => {
      const product = getProduct(slug);
      const n = Math.min(Math.floor(Number(qty)), 99);
      return product && n > 0 ? [{ product, qty: n }] : [];
    });
  } catch {
    lines = EMPTY;
  }
  return lines;
}

function write(next: CartLine[]) {
  localStorage.setItem(KEY, JSON.stringify(next.map((l) => ({ slug: l.product.slug, qty: l.qty }))));
  listeners.forEach((l) => l());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (e: StorageEvent) => e.key === KEY && listener();
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCart() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function setQty(slug: string, qty: number) {
  const current = read();
  const n = Math.max(0, Math.min(99, qty));
  const exists = current.some((l) => l.product.slug === slug);
  const product = getProduct(slug);
  if (!product) return;
  const next = exists
    ? current.map((l) => (l.product.slug === slug ? { ...l, qty: n } : l))
    : [...current, { product, qty: n }];
  write(next.filter((l) => l.qty > 0));
}

export function addToCart(slug: string) {
  const line = read().find((l) => l.product.slug === slug);
  setQty(slug, (line?.qty ?? 0) + 1);
}

export function clearCart() {
  write([]);
}

/** Low and high totals: some pieces have a price range that depends on size or seats. */
export function cartTotals(cart: CartLine[]) {
  return {
    count: cart.reduce((n, l) => n + l.qty, 0),
    from: cart.reduce((n, l) => n + l.product.priceFrom * l.qty, 0),
    to: cart.reduce((n, l) => n + l.product.priceTo * l.qty, 0),
  };
}
