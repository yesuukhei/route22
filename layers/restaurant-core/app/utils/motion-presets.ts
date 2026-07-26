/** Shared easing — soft deceleration, editorial not bouncy. */
export const EASE_EDITORIAL = [0.22, 1, 0.36, 1] as const

export const motionPresets = {
  editorial: {
    initial: { opacity: 0, y: 28 },
    enter: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: EASE_EDITORIAL },
    },
  },
  minimal: {
    initial: { opacity: 0, y: 14 },
    enter: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.55, ease: EASE_EDITORIAL },
    },
  },
  imageReveal: {
    initial: { opacity: 0, scale: 1.06 },
    enter: {
      opacity: 1,
      scale: 1,
      transition: { duration: 1.05, ease: EASE_EDITORIAL },
    },
  },
  /** Hero background: slow settle from slight zoom. */
  heroImage: {
    initial: { scale: 1.1, opacity: 0.85 },
    enter: {
      scale: 1,
      opacity: 1,
      transition: { duration: 1.6, ease: EASE_EDITORIAL },
    },
  },
  stagger: {
    container: {
      hidden: {},
      visible: {
        transition: { staggerChildren: 0.12, delayChildren: 0.1 },
      },
    },
    item: {
      hidden: { opacity: 0, y: 22 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.65, ease: EASE_EDITORIAL },
      },
    },
  },
  /** Mobile nav / overlay panels */
  dialog: {
    overlay: {
      initial: { opacity: 0 },
      enter: { opacity: 1, transition: { duration: 0.28, ease: EASE_EDITORIAL } },
      exit: { opacity: 0, transition: { duration: 0.2 } },
    },
    content: {
      initial: { opacity: 0, y: 16 },
      enter: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.4, ease: EASE_EDITORIAL, delay: 0.04 },
      },
      exit: { opacity: 0, y: 10, transition: { duration: 0.2 } },
    },
  },
  navItem: {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.45, ease: EASE_EDITORIAL },
    },
  },
  stepTransition: {
    initial: { opacity: 0, x: 16 },
    enter: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE_EDITORIAL } },
    exit: { opacity: 0, x: -12, transition: { duration: 0.25 } },
  },
} as const

export type MotionPresetName = keyof typeof motionPresets
