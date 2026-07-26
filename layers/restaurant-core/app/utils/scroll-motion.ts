/**
 * Shared ScrollTrigger scrub values.
 * Paired with Lenis (page smooth scroll): keep lag modest so motion
 * doesn’t feel double-buttery / mushy.
 *
 * `true` = 1:1 with scroll. Number = seconds for playhead catch-up.
 */
export const SCRUB = {
  /** Primary pinned scenes (hero, stacked paths) */
  pin: 0.45,
  /** Soft parallax / secondary drift */
  drift: 0.3,
} as const
