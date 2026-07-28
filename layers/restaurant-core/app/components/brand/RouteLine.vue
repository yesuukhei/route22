<script setup lang="ts">
/**
 * Single Route-line mark — angular connector inspired by "Route".
 */
withDefaults(
  defineProps<{
    tone?: 'light' | 'dark'
    active?: boolean
  }>(),
  {
    tone: 'light',
    active: false,
  },
)
</script>

<template>
  <svg
    class="route-line"
    :class="[
      active ? 'route-line-active' : tone === 'dark' ? 'route-line-dark' : 'route-line-light',
    ]"
    viewBox="0 0 48 12"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M1 9.5 H22 L30 2.5 H47"
      stroke="currentColor"
      stroke-width="1.25"
      stroke-linecap="square"
      stroke-linejoin="miter"
    />
  </svg>
</template>
