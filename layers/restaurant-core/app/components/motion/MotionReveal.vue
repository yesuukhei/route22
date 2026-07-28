<script setup lang="ts">
import { motion } from 'motion-v'
import type { MotionPresetName } from '../../utils/motion-presets'

const props = withDefaults(defineProps<{
  preset?: MotionPresetName
  as?: string
  delay?: number
  class?: string
}>(), {
  preset: 'editorial',
  as: 'div',
  delay: 0,
})

const { preset, prefersReducedMotion } = useMotionPreset(props.preset)

const initial = computed(() => {
  const base = 'initial' in preset.value ? preset.value.initial : { opacity: 0, y: 20 }
  return prefersReducedMotion.value ? { opacity: 1, y: 0 } : base
})

const enter = computed(() => {
  if (prefersReducedMotion.value) return { opacity: 1, y: 0 }
  const base = 'enter' in preset.value ? { ...preset.value.enter } : { opacity: 1, y: 0 }
  const transition =
    'transition' in base && base.transition && typeof base.transition === 'object'
      ? base.transition
      : null
  if (props.delay && transition) {
    return {
      ...base,
      transition: { ...transition, delay: props.delay },
    }
  }
  return base
})
</script>

<template>
  <motion.div
    :class="props.class"
    :as="as"
    :initial="initial"
    :while-in-view="enter"
    :viewport="{ once: true, margin: '-10% 0px' }"
  >
    <slot />
  </motion.div>
</template>
