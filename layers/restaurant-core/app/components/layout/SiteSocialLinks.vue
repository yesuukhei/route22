<script setup lang="ts">
import { computed } from 'vue'
import { useRestaurant } from '../../composables/useRestaurant'

/**
 * Social follow links — inline SVGs (no Icon runtime dependency).
 */
const props = withDefaults(
  defineProps<{
    links?: { label: string; href: string }[]
    /** light = on dark hero/footer; muted = on cream surfaces */
    tone?: 'light' | 'muted'
    size?: 'sm' | 'md'
    /** Mark links for Restaurant schema sameAs (footer). */
    schemaSameAs?: boolean
  }>(),
  {
    tone: 'light',
    size: 'md',
    schemaSameAs: false,
  },
)

const { restaurant } = useRestaurant()

const items = computed(() => props.links ?? restaurant.value.social ?? [])

const iconClass = computed(() =>
  props.size === 'sm' ? 'size-4' : 'size-5',
)

function kind(label: string) {
  const key = label.toLowerCase()
  if (key.includes('facebook')) return 'facebook'
  if (key.includes('instagram')) return 'instagram'
  return 'link'
}
</script>

<template>
  <nav
    v-if="items.length"
    class="flex items-center gap-4"
    aria-label="Social"
  >
    <a
      v-for="item in items"
      :key="item.href"
      :href="item.href"
      class="inline-flex size-11 items-center justify-center transition-opacity hover:opacity-80"
      :class="
        tone === 'light'
          ? 'text-foreground-light/70 hover:text-foreground-light'
          : 'text-muted hover:text-foreground'
      "
      target="_blank"
      rel="noopener noreferrer"
      :aria-label="item.label"
      :itemprop="schemaSameAs ? 'sameAs' : undefined"
    >
      <!-- Facebook -->
      <svg
        v-if="kind(item.label) === 'facebook'"
        :class="iconClass"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14C17.176 2.097 15.943 2 14.643 2 11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4z"
        />
      </svg>

      <!-- Instagram -->
      <svg
        v-else-if="kind(item.label) === 'instagram'"
        :class="iconClass"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
      >
        <path
          d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 8.2A3.2 3.2 0 1 1 12 8.8a3.2 3.2 0 0 1 0 6.4Z"
        />
        <path
          d="M17.5 6.3a1.2 1.2 0 1 1-2.4 0 1.2 1.2 0 0 1 2.4 0Z"
        />
        <path
          fill-rule="evenodd"
          d="M12 2.5c-2.45 0-2.76.01-3.72.05-.96.05-1.61.2-2.18.42a4.4 4.4 0 0 0-1.59 1.04 4.4 4.4 0 0 0-1.04 1.59c-.22.57-.37 1.22-.42 2.18C3.01 9.24 3 9.55 3 12s.01 2.76.05 3.72c.05.96.2 1.61.42 2.18a4.4 4.4 0 0 0 1.04 1.59 4.4 4.4 0 0 0 1.59 1.04c.57.22 1.22.37 2.18.42.96.04 1.27.05 3.72.05s2.76-.01 3.72-.05c.96-.05 1.61-.2 2.18-.42a4.4 4.4 0 0 0 1.59-1.04 4.4 4.4 0 0 0 1.04-1.59c.22-.57.37-1.22.42-2.18.04-.96.05-1.27.05-3.72s-.01-2.76-.05-3.72c-.05-.96-.2-1.61-.42-2.18a4.4 4.4 0 0 0-1.04-1.59 4.4 4.4 0 0 0-1.59-1.04c-.57-.22-1.22-.37-2.18-.42C14.76 2.51 14.45 2.5 12 2.5Zm0 1.8c2.4 0 2.69.01 3.64.05.88.04 1.35.19 1.67.31.42.16.72.36 1.04.67.31.32.51.62.67 1.04.12.32.27.79.31 1.67.04.95.05 1.24.05 3.64s-.01 2.69-.05 3.64c-.04.88-.19 1.35-.31 1.67-.16.42-.36.72-.67 1.04-.32.31-.62.51-1.04.67-.32.12-.79.27-1.67.31-.95.04-1.24.05-3.64.05s-2.69-.01-3.64-.05c-.88-.04-1.35-.19-1.67-.31a2.8 2.8 0 0 1-1.04-.67 2.8 2.8 0 0 1-.67-1.04c-.12-.32-.27-.79-.31-1.67C4.81 14.69 4.8 14.4 4.8 12s.01-2.69.05-3.64c.04-.88.19-1.35.31-1.67.16-.42.36-.72.67-1.04.32-.31.62-.51 1.04-.67.32-.12.79-.27 1.67-.31C9.31 4.31 9.6 4.3 12 4.3Z"
          clip-rule="evenodd"
        />
      </svg>

      <!-- Generic link fallback -->
      <svg
        v-else
        :class="iconClass"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.75"
        aria-hidden="true"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          d="M10 13a5 5 0 0 0 7.54.54l2.92-2.92a5 5 0 0 0-7.07-7.07L11.5 5.4M14 11a5 5 0 0 0-7.54-.54L3.54 13.38a5 5 0 0 0 7.07 7.07L12.5 18.6"
        />
      </svg>
    </a>
  </nav>
</template>
