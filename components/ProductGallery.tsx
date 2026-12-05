"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, type PanInfo } from "motion/react";
import { project, spring, springMomentum } from "@/lib/motion";

// A swipeable photo track. The photo stays under the finger (1:1), resists at
// the first and last photo instead of stopping dead, and a flick lands on the
// photo its momentum points to, carrying the finger's speed into the spring.
export function ProductGallery({ images, name }: { images: string[]; name: string }) {
  const [current, setCurrent] = useState(0);
  const frame = useRef<HTMLDivElement>(null);
  const width = useRef(0);
  // Mirrors width.current for render, so the drag limits follow the frame size.
  const [frameWidth, setFrameWidth] = useState(0);
  const x = useMotionValue(0);
  const reduce = useReducedMotion();

  const currentRef = useRef(0);

  // Keep the track aligned when the frame is resized (not when the photo changes,
  // which would cut the spring short).
  useEffect(() => {
    const el = frame.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      width.current = entry.contentRect.width;
      setFrameWidth(entry.contentRect.width);
      x.set(-currentRef.current * width.current);
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [x]);

  function goTo(index: number, velocity = 0) {
    const next = Math.max(0, Math.min(images.length - 1, index));
    currentRef.current = next;
    setCurrent(next);
    const target = -next * width.current;
    if (reduce) {
      x.set(target);
      return;
    }
    // Animate from wherever the track is now, so a tap mid-flight redirects it.
    animate(x, target, velocity ? { ...springMomentum, velocity } : spring);
  }

  function onDragEnd(_: PointerEvent | MouseEvent | TouchEvent, info: PanInfo) {
    const w = width.current || 1;
    const projected = x.get() + project(info.velocity.x);
    goTo(Math.round(-projected / w), info.velocity.x);
  }

  if (images.length === 0) {
    return (
      <div className="arch flex aspect-[4/5] items-end bg-stone-deep p-8">
        <p className="max-w-xs text-ink/70">
          New photos of the {name} are on the way. Visit a showroom to see it, or ask us on WhatsApp for pictures.
        </p>
      </div>
    );
  }

  const many = images.length > 1;

  return (
    <div>
      <div
        ref={frame}
        className="arch relative aspect-[4/5] overflow-hidden bg-stone"
        role="region"
        aria-roledescription="carousel"
        aria-label={`Photos of the ${name}`}
        tabIndex={many ? 0 : undefined}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(current + 1);
          if (e.key === "ArrowLeft") goTo(current - 1);
        }}
      >
        <motion.ul
          className={`flex h-full ${many ? "cursor-grab touch-pan-y active:cursor-grabbing" : ""}`}
          style={{ x }}
          drag={many ? "x" : false}
          // Explicit limits in track coordinates: first photo at 0, last at -(n-1) widths.
          // Past them the track follows the finger with growing resistance.
          dragConstraints={{ left: -(images.length - 1) * frameWidth, right: 0 }}
          dragElastic={0.18}
          dragMomentum={false}
          onDragEnd={onDragEnd}
        >
          {images.map((src, i) => (
            <li
              key={src}
              className="relative h-full w-full shrink-0"
              aria-hidden={i !== current}
            >
              <Image
                src={src}
                alt={`${name}, photo ${i + 1} of ${images.length}`}
                fill
                draggable={false}
                preload={i === 0}
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="pointer-events-none object-cover select-none"
              />
            </li>
          ))}
        </motion.ul>

        {many && (
          <p className="absolute right-5 bottom-4 rounded-full bg-ink/55 px-3 py-1 text-sm text-paper" aria-live="polite">
            {current + 1} of {images.length}
          </p>
        )}
      </div>

      {many && (
        <ul className="mt-4 flex gap-3" aria-label="Choose a photo">
          {images.map((src, i) => (
            <li key={src}>
              <button
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show photo ${i + 1}`}
                aria-current={i === current}
                className={`press relative block h-20 w-16 overflow-hidden rounded-md bg-stone ring-offset-2 ring-offset-paper ${i === current ? "ring-2 ring-moss" : "opacity-70 hover:opacity-100"}`}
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
