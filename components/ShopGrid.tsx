"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fade, settle } from "@/lib/motion";
import { productTypes, typePlural, type Product, type ProductType } from "@/data/products";

type Sort = "featured" | "low" | "high";

export function ShopGrid({ products, cards }: { products: Product[]; cards: Record<string, ReactNode> }) {
  const [type, setType] = useState<ProductType | "All">("All");
  const [sort, setSort] = useState<Sort>("featured");
  const reduce = useReducedMotion();

  const shown = useMemo(() => {
    const list = type === "All" ? products : products.filter((p) => p.type === type);
    if (sort === "low") return [...list].sort((a, b) => a.priceFrom - b.priceFrom);
    if (sort === "high") return [...list].sort((a, b) => b.priceFrom - a.priceFrom);
    return list;
  }, [products, type, sort]);

  const chip = (value: ProductType | "All", label: string) => {
    const on = type === value;
    const count = value === "All" ? products.length : products.filter((p) => p.type === value).length;
    return (
      <button
        key={value}
        type="button"
        aria-pressed={on}
        onClick={() => setType(value)}
        className={`press min-h-11 rounded-full border px-4 py-2 text-[0.95rem] sm:min-h-9 sm:py-1.5 ${on ? "border-moss bg-moss text-paper" : "border-ink/20 hover:border-moss"}`}
      >
        {label} <span className={on ? "text-paper/60" : "text-ink/65"}>{count}</span>
      </button>
    );
  };

  return (
    <>
      <div className="flex flex-col gap-6 border-y border-ink/10 py-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">{chip("All", "Everything")}</div>
          {productTypes.map((group) => (
            <div key={group.room} className="flex flex-wrap items-center gap-2">
              <span className="mr-2 w-28 text-ink/65">{group.room}</span>
              {group.types.map((t) => chip(t, typePlural[t]))}
            </div>
          ))}
        </div>
        <label className="flex shrink-0 items-center gap-3 text-ink/70">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="min-h-11 rounded-full border border-ink/20 bg-paper px-4 py-1.5 text-ink sm:min-h-9"
          >
            <option value="featured">By room</option>
            <option value="low">Price, low to high</option>
            <option value="high">Price, high to low</option>
          </select>
        </label>
      </div>

      <p className="mt-6 text-ink/65" aria-live="polite">
        {shown.length} {shown.length === 1 ? "piece" : "pieces"}
      </p>

      <motion.ul layout={!reduce} transition={settle} className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              // Cards spring to their new place when the filter or sort changes, so the
              // eye can follow a piece instead of the grid snapping. Reduced motion fades.
              layout={!reduce}
              initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.94, transition: { duration: 0.15 } }}
              transition={reduce ? fade : settle}
            >
              {cards[p.slug]}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
