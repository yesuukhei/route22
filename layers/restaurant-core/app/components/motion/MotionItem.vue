<script setup lang="ts">
import { motion } from 'motion-v'
import { motionStaggerItemKey } from '../../utils/motion-keys'
import { motionPresets } from '../../utils/motion-presets'

withDefaults(defineProps<{
  as?: string
  class?: string
}>(), {
  as: 'div',
})

const { prefersReducedMotion } = useMotionPreset('stagger')
const injected = inject(motionStaggerItemKey, null)

const variants = computed(() => {
  if (prefersReducedMotion.value) {
    return {
      hidden: { opacity: 1, y: 0 },
      visible: { opacity: 1, y: 0 },
    }
  }
  return injected?.value ?? motionPresets.stagger.item
})

const isStaggerChild = computed(() => injected != null)
</script>

<template>
  <motion.div
    v-if="isStaggerChild"
    :as="as"
    :class="$props.class"
    :variants="variants"
  >
    <slot />
  </motion.div>
  <motion.div
    v-else
    :as="as"
    :class="$props.class"
    :initial="'hidden'"
    :while-in-view="'visible'"
    :viewport="{ once: true, margin: '-10% 0px' }"
    :variants="variants"
  >
    <slot />
  </motion.div>
</template>
