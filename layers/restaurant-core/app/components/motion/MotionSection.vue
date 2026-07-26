<script setup lang="ts">
defineProps<{
  id?: string
  as?: string
  class?: string
}>()
</script>

<template>
  <MotionReveal :as="as || 'section'" :preset="'editorial'" :class="$props.class" :data-section="id">
    <slot />
  </MotionReveal>
</template>
