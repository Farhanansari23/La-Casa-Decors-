// Motion tokens, after Apple's "Designing Fluid Interfaces" (WWDC 2018).
// Springs start from the current on-screen value, so every animation can be
// interrupted and redirected. Bounce is kept for motion the visitor threw.

/** Default UI spring: critically damped, no overshoot (damping 1.0, response ~0.35 s). */
export const spring = { type: "spring", bounce: 0, duration: 0.35 } as const;

/** Slightly quicker spring for small elements such as menus and chips. */
export const springQuick = { type: "spring", bounce: 0, duration: 0.25 } as const;

/** After a flick or drag release: a little overshoot (damping ~0.8). */
export const springMomentum = { type: "spring", bounce: 0.18, duration: 0.4 } as const;

/**
 * Where a flick will come to rest, using Apple's exponential decay projection.
 * velocity in px/s; 0.998 feels like normal scrolling.
 */
export function project(velocity: number, decelerationRate = 0.998) {
  return ((velocity / 1000) * decelerationRate) / (1 - decelerationRate);
}
