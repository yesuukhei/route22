<script setup lang="ts">
import type { MenuCategory } from '../../types/menu'
import MenuCategoryTabs from './MenuCategoryTabs.vue'

defineProps<{
  title: string
  description: string
  categories: MenuCategory[]
  placeholderNote: string
  fullMenuHref?: string
  fullMenuLabel?: string
}>()
</script>

<template>
  <section id="menu" class="bg-surface py-section">
    <div class="mx-auto w-[min(100%-2.5rem,42rem)] md:w-[min(100%-2.5rem,46rem)]">
      <MotionReveal>
        <h2 class="font-display text-[clamp(2.5rem,5vw,4rem)] font-extrabold tracking-[-0.045em]">
          {{ title }}
        </h2>
        <p class="mt-4 max-w-[36rem] text-base leading-[1.7] text-muted md:text-lg">
          {{ description }}
        </p>
        <p class="mt-2 text-sm text-muted/75">{{ placeholderNote }}</p>
      </MotionReveal>

      <div class="mt-12">
        <MenuCategoryTabs :categories="categories" />
      </div>

      <div v-if="fullMenuHref" class="mt-12">
        <NuxtLink
          :to="fullMenuHref"
          class="inline-flex items-center gap-2 text-sm font-semibold tracking-[0.02em] text-foreground no-underline underline-offset-4 hover:underline"
        >
          {{ fullMenuLabel || 'View full menus' }}
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>
