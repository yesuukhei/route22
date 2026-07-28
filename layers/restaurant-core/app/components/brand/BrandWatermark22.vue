<script setup lang="ts">
withDefaults(
  defineProps<{
    tone?: 'light' | 'dark'
    size?: 'section' | 'footer' | 'panel'
  }>(),
  {
    tone: 'light',
    size: 'section',
  },
)
</script>

<template>
  <span
    class="brand-22 pointer-events-none select-none"
    :class="[
      tone === 'dark' ? 'brand-22-dark' : 'brand-22-light',
      size === 'section' && 'brand-22-section',
      size === 'footer' && 'brand-22-footer',
      size === 'panel' && 'brand-22-panel',
    ]"
    aria-hidden="true"
  >
    22
  </span>
</template>
