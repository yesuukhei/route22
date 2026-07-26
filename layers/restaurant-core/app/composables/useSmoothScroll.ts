import type Lenis from 'lenis'

type ScrollToFn = (
  target: string | number | HTMLElement,
  options?: { offset?: number; immediate?: boolean },
) => void

/** Access Lenis + shared scrollTo (falls back to native when Lenis is off). */
export function useSmoothScroll() {
  const { $lenis, $scrollTo } = useNuxtApp()

  return {
    lenis: ($lenis ?? null) as Lenis | null,
    scrollTo: ($scrollTo ?? scrollToFallback) as ScrollToFn,
  }
}

function scrollToFallback(
  target: string | number | HTMLElement,
  options?: { offset?: number; immediate?: boolean },
) {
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
