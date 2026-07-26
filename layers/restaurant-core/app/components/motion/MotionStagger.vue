<script setup lang="ts">
import { motion } from 'motion-v'
import { motionStaggerItemKey } from '../../utils/motion-keys'
import { motionPresets } from '../../utils/motion-presets'

defineProps<{
  class?: string
  /** Fire on mount instead of scroll (hero). */
  immediate?: boolean
}>()

const { prefersReducedMotion } = useMotionPreset('stagger')

const container = computed(() =>
  prefersReducedMotion.value
    ? {
        hidden: {},
        visible: { transition: { staggerChildren: 0, delayChildren: 0 } },
      }
    : motionPresets.stagger.container,
)

const item = computed(() =>
  prefersReducedMotion.value
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : motionPresets.stagger.item,
)

provide(motionStaggerItemKey, item)
</script>

<template>
  <motion.div
    :class="$props.class"
    :initial="'hidden'"
    :animate="immediate ? 'visible' : undefined"
    :while-in-view="immediate ? undefined : 'visible'"
    :viewport="immediate ? undefined : { once: true, margin: '-8% 0px' }"
    :variants="container"
  >
    <slot />
  </motion.div>
</template>
