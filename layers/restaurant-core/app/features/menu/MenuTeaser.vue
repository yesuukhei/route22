<script setup lang="ts">
import type { MenuTeaserCard } from '../../types/menu'

/**
 * Horizontal snap strip — modern / Lenis-friendly menu index.
 * Distinct from Wine’s full-bleed cinematic room.
 */
defineProps<{
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  cards: MenuTeaserCard[]
}>()
</script>

<template>
  <section id="menu" class="atmosphere-in bg-surface py-section" aria-label="Menus">
    <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
      <div class="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-10">
        <div class="max-w-[36rem]">
          <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">
            Menus
          </p>
          <span class="mark-rule" aria-hidden="true" />
          <h2 class="mt-5 max-w-[10ch] font-display text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-balance">
            {{ title }}
          </h2>
          <p class="mt-5 text-base leading-[1.7] text-muted md:text-lg">
            {{ description }}
          </p>
        </div>

        <NuxtLink
          :to="ctaHref"
          class="inline-flex shrink-0 items-center gap-2 text-sm font-medium tracking-[0.02em] text-muted no-underline underline-offset-4 hover:text-foreground hover:underline"
        >
          {{ ctaLabel }}
          <span aria-hidden="true">→</span>
        </NuxtLink>
      </div>
    </div>

    <!-- Full-bleed track; peeks past the content column for motion -->
    <div
      class="mt-12 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      tabindex="0"
      role="region"
      aria-label="Menu boards — scroll sideways"
    >
      <ul
        class="mx-auto flex w-max list-none gap-4 px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] pb-2 pe-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] ps-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] snap-x snap-mandatory"
      >
        <li
          v-for="(card, index) in cards"
          :key="card.id"
          class="w-[min(78vw,22rem)] shrink-0 snap-start sm:w-[min(42vw,26rem)]"
        >
          <NuxtLink
            :to="card.href"
            class="group relative block overflow-hidden rounded-3xl bg-border/40 no-underline"
          >
            <div class="relative aspect-[3/4]">
              <img
                :src="card.image"
                :alt="card.imageAlt"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                draggable="false"
              >
              <div
                class="absolute inset-0 bg-gradient-to-t from-background/75 via-background/10 to-transparent"
                aria-hidden="true"
              />
              <div class="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5">
                <div>
                  <p class="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-foreground-light/55">
                    0{{ index + 1 }}
                  </p>
                  <p class="mt-1 font-display text-2xl font-bold tracking-[-0.03em] text-foreground-light">
                    {{ card.label }}
                  </p>
                  <p class="mt-1 text-sm text-foreground-light/70">
                    {{ card.caption }}
                  </p>
                </div>
                <span
                  class="mb-1 text-foreground-light/70 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                >→</span>
              </div>
            </div>
          </NuxtLink>
        </li>
      </ul>
    </div>

    <p class="mx-auto mt-5 w-[min(100%-2.5rem,72rem)] text-xs text-muted/80 md:hidden">
      Swipe for brunch & lunch
    </p>
  </section>
</template>
