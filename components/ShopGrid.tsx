"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { spring } from "@/lib/motion";
import { productTypes, typePlural, type Product, type ProductType } from "@/data/products";

type Sort = "featured" | "low" | "high";

export function ShopGrid({ products, cards }: { products: Product[]; cards: Record<string, ReactNode> }) {
  const [type, setType] = useState<ProductType | "All">("All");
  const [sort, setSort] = useState<Sort>("featured");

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
        className={`press relative isolate min-h-11 rounded-full border px-4 text-[0.95rem] ${on ? "border-moss text-paper" : "border-ink/20 hover:border-moss"}`}
      >
        {/* One highlight slides to the chosen chip, so the eye follows the change. */}
        {on && (
          <motion.span
            layoutId="chip-highlight"
            className="absolute inset-[-1px] -z-10 rounded-full bg-moss"
            transition={spring}
          />
        )}
        {label} <span className={on ? "text-paper/70" : "text-ink/65"}>{count}</span>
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
            className="min-h-11 rounded-full border border-ink/20 bg-paper px-4 text-ink"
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

      <motion.ul layout transition={spring} className="mt-6 grid grid-cols-2 gap-x-5 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
        <AnimatePresence mode="popLayout" initial={false}>
          {shown.map((p) => (
            <motion.li
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={spring}
            >
              {cards[p.slug]}
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </>
  );
}
