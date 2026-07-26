/**
 * Shared pin state so SiteHeader can fade out while the hero is scrubbing.
 * 0 = fully visible, 1 = fully hidden.
 */
export function useHeroPinHeader() {
  const hideAmount = useState<number>('hero-pin-header-hide', () => 0)
  const { ScrollTrigger } = useGsap()
  const { scrollTo } = useSmoothScroll()

  function setHideAmount(value: number) {
    hideAmount.value = Math.min(1, Math.max(0, value))
  }

  function reset() {
    hideAmount.value = 0
  }

  /** Pin-safe jump to page top — native #top hash scroll lands mid pin-spacer. */
  function goToTop(event?: Event) {
    event?.preventDefault()
    reset()

    if (!import.meta.client) return

    scrollTo(0, { immediate: true })
    history.replaceState(null, '', '#top')

    requestAnimationFrame(() => {
      ScrollTrigger.update()
      reset()
    })
  }

  return { hideAmount, setHideAmount, reset, goToTop }
}
