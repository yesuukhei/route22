<script setup lang="ts">
import { motion } from 'motion-v'
import { motionPresets } from '../../utils/motion-presets'

const props = withDefaults(defineProps<{
  src: string
  alt: string
  priority?: boolean
  decorative?: boolean
  class?: string
  delay?: number
}>(), {
  priority: false,
  decorative: false,
  delay: 0,
})

const { prefersReducedMotion } = useMotionPreset('imageReveal')

const initial = computed(() =>
  prefersReducedMotion.value
    ? { opacity: 1, scale: 1 }
    : motionPresets.imageReveal.initial,
)

const enter = computed(() => {
  if (prefersReducedMotion.value) return { opacity: 1, scale: 1 }
  const base = { ...motionPresets.imageReveal.enter }
  if (props.delay && base.transition && typeof base.transition === 'object') {
    return {
      ...base,
      transition: { ...base.transition, delay: props.delay },
    }
  }
  return base
})
</script>

<template>
  <div :class="['relative w-full overflow-hidden bg-border/40', $props.class]">
    <motion.img
      :src="src"
      :alt="decorative ? '' : alt"
      :aria-hidden="decorative ? 'true' : undefined"
      class="absolute inset-0 h-full w-full object-cover"
      :loading="priority ? 'eager' : 'lazy'"
      decoding="async"
      referrerpolicy="no-referrer"
      :initial="initial"
      :while-in-view="enter"
      :viewport="{ once: true, margin: '-8% 0px' }"
      :while-hover="prefersReducedMotion ? undefined : { scale: 1.03, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }"
    />
  </div>
</template>
