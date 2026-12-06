"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion, type PanInfo } from "motion/react";
import { fade, flick, project, settle, snappy } from "@/lib/motion";

// Photos change three ways: swipe the main image, press the arrow keys, or pick a
// thumbnail. A swipe is judged by where the flick would land, not where the finger
// let go, so a short fast flick turns the page the same as a long slow drag.
// The next photo enters from the side it was pulled from and the old one leaves the
// opposite way, so the direction of travel always matches the gesture.
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [[current, direction], setState] = useState<[number, number]>([0, 0]);
  const [flung, setFlung] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  if (images.length === 0) {
    return (
      <div className="arch flex aspect-[4/5] items-end bg-stone-deep p-8">
        <p className="max-w-xs text-ink/65">
          New photos of the {name} are on the way. Visit a showroom to see it, or ask us on WhatsApp for pictures.
        </p>
      </div>
    );
  }

  const many = images.length > 1;

  const go = (next: number, fromFlick = false) => {
    const wrapped = (next + images.length) % images.length;
    if (wrapped === current) return;
    setFlung(fromFlick);
    setState([wrapped, next > current ? 1 : -1]);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const width = frame.current?.offsetWidth ?? 400;
    const landing = info.offset.x + project(info.velocity.x);
    if (landing < -width / 3) go(current + 1, true);
    else if (landing > width / 3) go(current - 1, true);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") go(current + 1);
    else if (e.key === "ArrowLeft") go(current - 1);
    else return;
    e.preventDefault();
  };

  const enter = reduce ? fade : flung ? flick : settle;

  return (
    <div>
      <div
        ref={frame}
        className="arch relative aspect-[4/5] overflow-hidden bg-stone focus-visible:outline-offset-4"
        role={many ? "region" : undefined}
        aria-roledescription={many ? "carousel" : undefined}
        aria-label={many ? `Photos of the ${name}. Use the arrow keys to browse.` : undefined}
        tabIndex={many ? 0 : undefined}
        onKeyDown={many ? onKeyDown : undefined}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={images[current]}
            custom={direction}
            className={`absolute inset-0 ${many ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""}`}
            variants={{
              enter: (d: number) => (reduce ? { opacity: 0 } : { x: d >= 0 ? "100%" : "-100%", opacity: 1 }),
              center: { x: 0, opacity: 1 },
              exit: (d: number) => (reduce ? { opacity: 0 } : { x: d >= 0 ? "-100%" : "100%", opacity: 1 }),
            }}
            initial="enter"
            animate="center"
            exit="exit"
            transition={enter}
            // Drag tracks the finger 1:1 and rubber-bands; the spring takes over
            // from the release velocity, so there is no seam between hand and motion.
            drag={many && !reduce ? "x" : false}
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.6}
            dragTransition={{ bounceStiffness: 400, bounceDamping: 40 }}
            onDragEnd={onDragEnd}
          >
            <Image
              src={images[current]}
              alt={`${name}, photo ${current + 1} of ${images.length}`}
              fill
              preload={current === 0}
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="pointer-events-none object-cover select-none"
              draggable={false}
            />
          </motion.div>
        </AnimatePresence>

        {many && (
          <p className="pointer-events-none absolute right-4 bottom-4 rounded-full bg-ink/60 px-3 py-1 text-sm tabular-nums text-paper" aria-hidden="true">
            {current + 1} / {images.length}
          </p>
        )}
      </div>

      {many && (
        <ul className="-mx-1 mt-4 flex gap-3 overflow-x-auto px-1 py-1" aria-label="More photos">
          {images.map((src, i) => (
            <li key={src} className="shrink-0">
              <button
                type="button"
                onClick={() => go(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === current}
                className={`press relative block h-20 w-16 overflow-hidden rounded-lg bg-stone ${i === current ? "" : "opacity-60 hover:opacity-100"}`}
              >
                <Image src={src} alt="" fill sizes="64px" className="object-cover" />
                {i === current && (
                  <motion.span
                    layoutId="gallery-thumb"
                    className="absolute inset-0 rounded-lg ring-2 ring-moss ring-inset"
                    transition={reduce ? { duration: 0 } : snappy}
                    aria-hidden="true"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
