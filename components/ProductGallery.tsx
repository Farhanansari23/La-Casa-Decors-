"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";

export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);

  if (images.length === 0) {
    return (
      <div className="arch flex aspect-[4/5] items-end bg-stone-deep p-8">
        <p className="max-w-xs text-ink/65">
          New photos of the {name} are on the way. Visit a showroom to see it, or ask us on WhatsApp for pictures.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="arch relative aspect-[4/5] overflow-hidden bg-stone">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={images[current]}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Image
              src={images[current]}
              alt={`${name}, photo ${current + 1} of ${images.length}`}
              fill
              preload={current === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {images.length > 1 && (
        <ul className="mt-4 flex gap-3" aria-label="More photos">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => setCurrent(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === current}
                className={`relative block h-20 w-16 overflow-hidden rounded-md bg-stone ring-offset-2 ring-offset-paper ${i === current ? "ring-2 ring-moss" : "opacity-70 hover:opacity-100"}`}
              >
                <Image src={src} alt="" fill sizes="64px" className="object-cover" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
