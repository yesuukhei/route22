import Lenis from 'lenis'

type ScrollToFn = (
  target: string | number | HTMLElement,
  options?: { offset?: number; immediate?: boolean },
) => void

/**
 * Page-level smooth scroll (Lenis) synced to GSAP ScrollTrigger.
 * Desktop / fine pointer only — touch keeps native momentum scrolling.
 */
export default defineNuxtPlugin((nuxtApp) => {
  if (!import.meta.client) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const coarsePointer = window.matchMedia('(pointer: coarse)').matches
  const router = useRouter()

  if (reduceMotion || coarsePointer) {
    router.beforeEach((to, from) => {
      if (to.path !== from.path && !to.hash) {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      }
    })

    return {
      provide: {
        lenis: null as Lenis | null,
        scrollTo: scrollToNative as ScrollToFn,
      },
    }
  }

  const { gsap, ScrollTrigger } = useGsap()

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    // Soften in-page hash links (nav → #menu, etc.)
    anchors: true,
  })

  lenis.on('scroll', ScrollTrigger.update)

  const tick = (time: number) => {
    lenis.raf(time * 1000)
  }
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)

  document.documentElement.classList.add('lenis', 'lenis-smooth')

  const scrollTo: ScrollToFn = (target, options) => {
    lenis.scrollTo(target, {
      offset: options?.offset ?? 0,
      immediate: options?.immediate ?? false,
      duration: options?.immediate ? 0 : undefined,
    })
  }

  router.beforeEach((to, from) => {
    // Reset scroll as soon as we leave a page so the next view fades in at top.
    if (to.path !== from.path && !to.hash) {
      lenis.scrollTo(0, { immediate: true })
    }
  })

  if (import.meta.hot) {
    import.meta.hot.dispose(() => {
      gsap.ticker.remove(tick)
      lenis.destroy()
      document.documentElement.classList.remove('lenis', 'lenis-smooth')
    })
  }

  return {
    provide: {
      lenis,
      scrollTo,
    },
  }
})

const scrollToNative: ScrollToFn = (target, options) => {
  const behavior = options?.immediate ? 'auto' : 'smooth'
  if (typeof target === 'number') {
    window.scrollTo({ top: target, left: 0, behavior })
    return
  }
  const el =
    typeof target === 'string' ? document.querySelector(target) : target
  if (el instanceof HTMLElement) {
    el.scrollIntoView({ behavior, block: 'start' })
  }
}
