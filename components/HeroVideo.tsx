"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion, useMotionTemplate, useReducedMotion, useScroll, useTransform } from "motion/react";

// The one orchestrated motion on the site: the full-bleed showroom film
// narrows into the arched outline of a sofa back as the visitor scrolls.
// It tracks the scroll 1:1 (no easing lag) and animates a clip-path, so the
// video never re-lays out while it shrinks.
export function HeroVideo({ video, poster }: { video: string | null; poster?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const side = useTransform(scrollYProgress, [0, 0.7], [0, 19]);
  const top = useTransform(scrollYProgress, [0, 0.7], [0, 18]);
  const bottom = useTransform(scrollYProgress, [0, 0.7], [0, 4]);
  const radius = useTransform(scrollYProgress, [0, 0.7], [0, 999]);
  const clipPath = useMotionTemplate`inset(${top}% ${side}% ${bottom}% ${side}% round ${radius}px ${radius}px 16px 16px)`;

  const headlineY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-30%"]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);
  const captionY = useTransform(scrollYProgress, [0.55, 0.8], [12, 0]);

  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(!reduce);

  function toggle() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      void v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  }

  const control = video ? <PlayPause playing={playing} onToggle={toggle} /> : null;

  const media = video ? (
    <video
      ref={videoRef}
      className="h-full w-full object-cover"
      src={video}
      poster={poster}
      autoPlay={!reduce}
      muted
      loop
      playsInline
      aria-label="A walk through the La Casa showroom in Kathmandu"
    />
  ) : (
    // eslint-disable-next-line @next/next/no-img-element
    <img className="h-full w-full object-cover" src={poster} alt="The La Casa showroom" />
  );

  if (reduce) {
    return (
      <section className="relative h-[85svh] overflow-hidden bg-moss">
        {media}
        <HeroText />
        {control}
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[220svh] bg-paper">
      <div className="sticky top-0 h-svh overflow-hidden">
        <motion.div style={{ clipPath }} className="absolute inset-0 bg-moss">
          {media}
          <motion.div style={{ y: headlineY, opacity: headlineOpacity }} className="absolute inset-0">
            <HeroText />
          </motion.div>
        </motion.div>
        <motion.p
          style={{ opacity: captionOpacity, y: captionY }}
          className="absolute top-[10svh] left-1/2 w-full max-w-xl -translate-x-1/2 px-5 text-center text-lg text-ink/75"
        >
          Every curve is cut, padded and upholstered in our workshop, then finished to your size and fabric.
        </motion.p>
        {/* Outside the clip, so it stays reachable while the film shrinks. */}
        {control}
      </div>
    </section>
  );
}

// Moving video that plays for more than five seconds needs a way to stop it
// (WCAG 2.2.2). A real button, 44 x 44, with a text label for screen readers.
function PlayPause({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="press absolute right-4 bottom-4 z-10 flex size-11 items-center justify-center rounded-full bg-ink/55 text-paper backdrop-blur-md hover:bg-ink/70 sm:right-6 sm:bottom-6"
    >
      <span className="sr-only">{playing ? "Pause showroom video" : "Play showroom video"}</span>
      <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
        {playing ? <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" /> : <path d="M4.5 2.2v11.6L13.5 8z" />}
      </svg>
    </button>
  );
}

function HeroText() {
  return (
    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/70 via-ink/10 to-transparent p-6 pb-20 text-paper sm:p-12 sm:pb-16">
      <h1 className="font-display max-w-4xl text-[clamp(3.25rem,9vw,8.5rem)]">Crafted in Nepal, made for your home</h1>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="press rounded-full bg-paper px-6 py-3 font-medium text-moss hover:bg-stone">
          Shop furniture
        </Link>
        <Link
          href="/services"
          className="press rounded-full border border-paper/60 px-6 py-3 font-medium text-paper hover:bg-paper/10"
        >
          Plan an interior
        </Link>
      </div>
    </div>
  );
}
