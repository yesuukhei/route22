import { motionPresets, type MotionPresetName } from '../utils/motion-presets'

/** Presets that MotionReveal can apply as initial/enter pairs. */
const revealPresets = new Set<MotionPresetName>(['editorial', 'minimal', 'imageReveal', 'heroImage', 'stepTransition'])

export function useMotionPreset(name: MotionPresetName = 'editorial') {
  const prefersReducedMotion = useReducedMotion()

  const preset = computed(() => {
    if (prefersReducedMotion.value) {
      return {
        initial: { opacity: 1, y: 0, x: 0, scale: 1 },
        enter: { opacity: 1, y: 0, x: 0, scale: 1, transition: { duration: 0 } },
        exit: { opacity: 1, transition: { duration: 0 } },
      }
    }
    if (!revealPresets.has(name)) {
      return motionPresets.editorial
    }
    return motionPresets[name]
  })

  return { preset, prefersReducedMotion }
}

function useReducedMotion() {
  const reduced = ref(false)

  onMounted(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    reduced.value = mq.matches
    const handler = (e: MediaQueryListEvent) => {
      reduced.value = e.matches
    }
    mq.addEventListener('change', handler)
    onUnmounted(() => mq.removeEventListener('change', handler))
  })

  return reduced
}
