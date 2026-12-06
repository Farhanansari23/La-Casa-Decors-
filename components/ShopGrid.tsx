"use client";

import { useMemo, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { fade, settle } from "@/lib/motion";
import { productTypes, typePlural, type Product, type ProductType, type Room } from "@/data/products";
import { GlassTabs } from "@/components/liquid-glass";
import { GlassSelect } from "@/components/liquid-glass/glass-select";

type Sort = "featured" | "low" | "high";

export function ShopGrid({ products, cards }: { products: Product[]; cards: Record<string, ReactNode> }) {
  const [room, setRoom] = useState<Room | "All">("All");
  const [type, setType] = useState<ProductType | "All">("All");
  const [sort, setSort] = useState<Sort>("featured");
  const reduce = useReducedMotion();

  const shown = useMemo(() => {
    const list = products.filter((p) => (room === "All" || p.room === room) && (type === "All" || p.type === type));
    if (sort === "low") return [...list].sort((a, b) => a.priceFrom - b.priceFrom);
    if (sort === "high") return [...list].sort((a, b) => b.priceFrom - a.priceFrom);
    return list;
  }, [products, room, type, sort]);

  const label = (text: string, count: number) => (
    <>
      {text} <span className="font-normal">{count}</span>
    </>
  );
  const rooms = [
    { value: "All" as const, label: label("Everything", products.length) },
    ...productTypes.map((g) => ({ value: g.room, label: label(g.room, products.filter((p) => p.room === g.room).length) })),
  ];
  const types =
    room === "All"
      ? []
      : [
          { value: "All" as const, label: label(`All ${room.toLowerCase()}`, products.filter((p) => p.room === room).length) },
          ...productTypes
            .find((g) => g.room === room)!
            .types.map((t) => ({ value: t, label: label(typePlural[t], products.filter((p) => p.type === t).length) })),
        ];

  return (
    <>
      <div className="flex flex-col gap-6 border-y border-ink/10 py-6 lg:flex-row lg:items-end lg:justify-between">
        {/* Room first, then its types: the selection travels between options as a glass lens.
            The rows scroll sideways on a phone rather than wrap, so each stays one control. */}
        <div className="min-w-0 space-y-1">
          {/* Too wide for a small phone, so the row scrolls sideways, edge to edge; py-2 leaves
              the glass lens room to swell as it travels without being clipped. */}
          <div className="-mx-5 overflow-x-auto px-5 py-2 sm:mx-0 sm:px-0">
            <GlassTabs
              aria-label="Room"
              size="lg"
              value={room}
              onValueChange={(next) => {
                setRoom(next);
                setType("All");
              }}
              options={rooms}
            />
          </div>
          <AnimatePresence initial={false} mode="wait">
            {types.length > 0 && (
              <motion.div
                key={room}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, transition: { duration: 0.12 } }}
                transition={reduce ? fade : settle}
                className="-mx-5 overflow-x-auto px-5 py-2 sm:mx-0 sm:px-0"
              >
                <GlassTabs aria-label={`${room} pieces`} size="lg" value={type} onValueChange={setType} options={types} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* Liquid Glass UI's select: the list swells out of the button. Its label sits above it. */}
        <GlassSelect
          label="Sort by"
          className="shrink-0"
          value={sort}
          onValueChange={(next) => next && setSort(next as Sort)}
          options={[
            { value: "featured", label: "By room" },
            { value: "low", label: "Price, low to high" },
            { value: "high", label: "Price, high to low" },
          ]}
        />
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
