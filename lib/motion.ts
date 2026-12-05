import type { Transition } from "motion/react";

// One spring vocabulary for the whole site, after Apple's damping + response model.
// bounce 0 is critically damped: no overshoot, a calm settle. Motion's visualDuration
// plays the part of Apple's "response": how quickly the value gets there.

/** Default for anything that appears, moves or resizes. */
export const settle: Transition = { type: "spring", bounce: 0, visualDuration: 0.4 };

/** Small, quick changes: chips, thumbnails, menu items. */
export const snappy: Transition = { type: "spring", bounce: 0, visualDuration: 0.28 };

/** Only after a gesture that carried momentum, such as a swipe in the gallery. */
export const flick: Transition = { type: "spring", bounce: 0.15, visualDuration: 0.35 };

/** Reduced motion: a short cross-fade, nothing travels. */
export const fade: Transition = { duration: 0.2, ease: "easeOut" };

/**
 * Where a flick would come to rest, using the exponential decay that iOS scroll
 * views use (from Apple's "Designing Fluid Interfaces" sample code).
 */
export function project(velocity: number, decelerationRate = 0.998) {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}
