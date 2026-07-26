<script setup lang="ts">
import type { ExperienceItem } from '../../types/content'

defineProps<{
  title: string
  description: string
  items: ExperienceItem[]
}>()

const { goToReservation } = useReservationPrefill()

function onAction(item: ExperienceItem) {
  if (item.href.startsWith('#reservation')) {
    const seating = item.href.includes('terrace') ? 'terrace' as const : undefined
    goToReservation(seating ? { seating } : undefined)
    return
  }
  if (import.meta.client && item.href.startsWith('#')) {
    const { scrollTo } = useSmoothScroll()
    scrollTo(item.href)
  }
}
</script>

<template>
  <section id="experience" class="bg-surface-soft py-section">
    <div class="mx-auto w-[min(100%-2rem,72rem)]">
      <MotionReveal>
        <UiSectionHeading
          eyebrow="The evening"
          :title="title"
          :description="description"
        />
      </MotionReveal>

      <div class="mt-11 grid gap-6 lg:grid-cols-12 lg:gap-7">
        <article v-for="(item, index) in items" :key="item.id" :class="['grid gap-5', index === 0 ? 'lg:col-span-7 [&_.card-media]:lg:aspect-[16/10]' : 'lg:col-span-5']">
          <MotionImage
            :src="item.image"
            :alt="item.alt"
            class="aspect-[4/3]"
            sizes="(max-width: 768px) 100vw, 40vw"
          />
          <div>
            <h3 class="m-0 font-display text-[1.75rem]">{{ item.title }}</h3>
            <p class="my-[0.65rem] mb-4 leading-[1.65]">{{ item.description }}</p>
            <button type="button" class="min-h-11 border-0 bg-transparent p-0 text-sm font-semibold text-secondary underline underline-offset-[0.2em]" @click="onAction(item)">
              {{ item.actionLabel }}
            </button>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

