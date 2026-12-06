"use client";

import Link from "next/link";
import { GlassButton } from "@/components/liquid-glass";
import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";

// The one orchestrated motion on the site: the full-bleed showroom film
// narrows into the arched outline of a sofa back as the visitor scrolls.
export function HeroVideo({ video, poster }: { video: string | null; poster?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  // A critically damped spring sits between the wheel and the frame, so uneven
  // scroll input (mouse wheels step in notches) reads as one continuous glide.
  const progress = useSpring(scrollYProgress, { stiffness: 260, damping: 40, mass: 0.6, restDelta: 0.0005 });

  const width = useTransform(progress, [0, 0.7], ["100%", "62%"]);
  const height = useTransform(progress, [0, 0.7], ["100%", "78%"]);
  const radius = useTransform(progress, [0, 0.7], ["0px 0px 0px 0px", "999px 999px 16px 16px"]);
  // The film settles back slightly as it narrows, like a picture set into a wall.
  const filmScale = useTransform(progress, [0, 0.7], [1.08, 1]);
  const headlineY = useTransform(progress, [0, 0.5], ["0%", "-40%"]);
  const headlineOpacity = useTransform(progress, [0, 0.35], [1, 0]);
  const captionOpacity = useTransform(progress, [0.55, 0.8], [0, 1]);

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
      <section className="relative -mt-15 h-[85svh] overflow-hidden bg-moss">
        {media}
        <HeroText />
        {control}
      </section>
    );
  }

  return (
    <section ref={ref} className="relative -mt-15 h-[220svh] bg-paper">
      <div className="sticky top-0 flex h-svh items-end justify-center overflow-hidden pb-[4svh]">
        <motion.div
          style={{ width, height, borderRadius: radius }}
          className="relative overflow-hidden bg-moss"
        >
          <motion.div style={{ scale: filmScale }} className="h-full w-full">
            {media}
          </motion.div>
          <motion.div style={{ y: headlineY, opacity: headlineOpacity }} className="absolute inset-0">
            <HeroText />
          </motion.div>
        </motion.div>
        <motion.p
          style={{ opacity: captionOpacity }}
          className="absolute top-[7svh] left-1/2 w-full max-w-xl -translate-x-1/2 px-5 text-center text-lg text-ink/75"
        >
          Every curve is cut, padded and upholstered in our workshop, then finished to your size and fabric.
        </motion.p>
        {/* Outside the shrinking frame, so it stays reachable throughout the scroll. */}
        {control}
      </div>
    </section>
  );
}

// Moving video that plays for more than five seconds needs a way to stop it
// (WCAG 2.2.2). A real button, 44 x 44, with a text label for screen readers.
function PlayPause({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <div className="absolute right-4 bottom-4 z-10 sm:right-6 sm:bottom-6">
      <GlassButton
        size="lg"
        tint={0.25}
        onClick={onToggle}
        aria-label={playing ? "Pause showroom video" : "Play showroom video"}
        className="w-12 !px-0 text-paper"
      >
        <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
          {playing ? <path d="M4 2.5h2.5v11H4zM9.5 2.5H12v11H9.5z" /> : <path d="M4.5 2.2v11.6L13.5 8z" />}
        </svg>
      </GlassButton>
    </div>
  );
}

function HeroText() {
  return (
    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/70 via-ink/10 to-transparent p-6 pb-14 text-paper sm:p-12 sm:pb-16">
      <h1 className="font-display max-w-4xl text-[clamp(3.25rem,9vw,8.5rem)] leading-[0.98]">Crafted in Nepal, made for your home</h1>
      <div className="mt-8 flex flex-wrap gap-3">
        {/* The main action in moss; the second in clear glass, where the video bends through it. */}
        <GlassButton asChild material="tinted" size="lg" className="bg-moss text-paper">
          <Link href="/shop">Shop furniture</Link>
        </GlassButton>
        <GlassButton asChild size="lg" className="text-ink">
          <Link href="/services">Plan an interior</Link>
        </GlassButton>
      </div>
    </div>
  );
}
