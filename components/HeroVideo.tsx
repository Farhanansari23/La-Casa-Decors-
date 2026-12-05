"use client";

import Link from "next/link";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

// The one orchestrated motion on the site: the full-bleed showroom film
// narrows into the arched outline of a sofa back as the visitor scrolls.
export function HeroVideo({ video, poster }: { video: string | null; poster?: string }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const width = useTransform(scrollYProgress, [0, 0.7], ["100%", "62%"]);
  const height = useTransform(scrollYProgress, [0, 0.7], ["100%", "78%"]);
  const radius = useTransform(scrollYProgress, [0, 0.7], ["0px 0px 0px 0px", "999px 999px 16px 16px"]);
  const headlineY = useTransform(scrollYProgress, [0, 0.5], ["0%", "-40%"]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);
  const captionOpacity = useTransform(scrollYProgress, [0.55, 0.8], [0, 1]);

  const media = video ? (
    <video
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
      </section>
    );
  }

  return (
    <section ref={ref} className="relative h-[220svh] bg-paper">
      <div className="sticky top-0 flex h-svh items-end justify-center overflow-hidden pb-[4svh]">
        <motion.div
          style={{ width, height, borderRadius: radius }}
          className="relative overflow-hidden bg-moss"
        >
          {media}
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
      </div>
    </section>
  );
}

function HeroText() {
  return (
    <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-ink/70 via-ink/10 to-transparent p-6 pb-14 text-paper sm:p-12 sm:pb-16">
      <h1 className="font-display max-w-4xl text-[clamp(3.25rem,9vw,8.5rem)]">Crafted in Nepal, made for your home</h1>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/shop" className="rounded-full bg-paper px-6 py-3 font-medium text-moss hover:bg-stone">
          Shop furniture
        </Link>
        <Link
          href="/services"
          className="rounded-full border border-paper/60 px-6 py-3 font-medium text-paper hover:bg-paper/10"
        >
          Plan an interior
        </Link>
      </div>
    </div>
  );
}
