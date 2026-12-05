"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { settle } from "@/lib/motion";

type Step = { title: string; text: string };

// A real sequence, so it is numbered. On wide screens the list pins while
// scroll moves through the steps; on small screens and with reduced motion it is a plain list.
export function ProcessSteps({ steps }: { steps: Step[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setActive(Math.min(steps.length - 1, Math.floor(v * steps.length)));
  });

  const list = (pinned: boolean) => (
    <ol className="space-y-8">
      {steps.map((step, i) => {
        const on = !pinned || i === active;
        return (
          <li key={step.title} className="grid grid-cols-[3.5rem_1fr] gap-4">
            <span
              className={`font-display text-4xl transition-colors duration-500 ${on ? "text-brass" : "text-paper/25"}`}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <div>
              <h3 className={`font-display text-3xl transition-colors duration-500 ${on ? "text-paper" : "text-paper/35"}`}>
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <motion.p
                initial={false}
                animate={{ opacity: on ? 1 : 0.35 }}
                transition={settle}
                className="mt-2 max-w-md text-paper/80"
              >
                {step.text}
              </motion.p>
            </div>
          </li>
        );
      })}
    </ol>
  );

  const intro = (
    <div>
      <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] text-paper">How an interior comes together</h2>
      <p className="mt-6 max-w-sm text-paper/75">
        Every home, restaurant and clinic we design follows the same five steps, from the first measurements to a visit after you move in.
      </p>
      {!reduce && (
        <div className="mt-10 hidden h-1 w-48 overflow-hidden rounded-full bg-paper/15 lg:block" aria-hidden="true">
          <motion.div className="h-full origin-left bg-brass" style={{ scaleX: scrollYProgress }} />
        </div>
      )}
    </div>
  );

  return (
    <section className="bg-moss">
      {/* Small screens or reduced motion: plain list */}
      <div className={`mx-auto max-w-7xl gap-12 px-5 py-24 sm:px-8 ${reduce ? "grid lg:grid-cols-2" : "grid lg:hidden"}`}>
        {intro}
        {list(false)}
      </div>

      {!reduce && (
        <div ref={ref} className="relative hidden h-[300vh] lg:block">
          <div className="sticky top-0 mx-auto grid h-svh max-w-7xl grid-cols-2 items-center gap-16 px-8">
            {intro}
            {list(true)}
          </div>
        </div>
      )}
    </section>
  );
}
