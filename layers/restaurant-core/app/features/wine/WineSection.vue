<script setup lang="ts">
/**
 * Cinematic wine lounge — full-bleed cellar, type + stat in the lower third.
 * Quiet luxury, not a split feature block.
 */
defineProps<{
  title: string
  body: string
  image: string
  imageAlt: string
  stat?: string
  statLabel?: string
  actionLabel: string
}>()

const { goToReservation } = useReservationPrefill()
</script>

<template>
  <section
    id="wine"
    class="relative overflow-hidden bg-background text-foreground-light"
    aria-label="Wine lounge"
  >
    <div class="relative min-h-[92svh] w-full md:min-h-svh">
      <img
        :src="image"
        :alt="imageAlt"
        class="absolute inset-0 h-full w-full scale-[1.02] object-cover"
        width="1600"
        height="1200"
        loading="lazy"
        decoding="async"
      >
      <!-- Deep lounge grade — darker than menu, more vignette -->
      <div
        class="absolute inset-0 bg-[linear-gradient(105deg,rgba(12,12,11,.88)_0%,rgba(12,12,11,.45)_42%,rgba(12,12,11,.25)_68%,rgba(12,12,11,.72)_100%)]"
        aria-hidden="true"
      />
      <div
        class="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,.35)_0%,transparent_28%,rgba(12,12,11,.78)_100%)]"
        aria-hidden="true"
      />

      <div class="relative z-10 mx-auto flex min-h-[92svh] w-[min(100%-2.5rem,72rem)] flex-col justify-end pb-16 pt-28 md:min-h-svh md:pb-20">
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/55">
          Wine
        </p>

        <h2 class="mt-4 max-w-[11ch] font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-balance">
          {{ title }}
        </h2>

        <p class="mt-5 max-w-[28rem] text-base leading-[1.75] text-foreground-light/72 md:text-lg">
          {{ body }}
        </p>

        <div
          v-if="stat"
          class="mt-10 flex flex-wrap items-end gap-x-10 gap-y-6"
        >
          <div>
            <p class="font-display text-[clamp(3.25rem,7vw,5rem)] font-extrabold leading-none tracking-[-0.05em]">
              {{ stat }}
            </p>
            <p
              v-if="statLabel"
              class="mt-2 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-foreground-light/50"
            >
              {{ statLabel }}
            </p>
          </div>

          <button
            type="button"
            class="mb-2 inline-flex items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold tracking-[0.02em] text-foreground-light underline-offset-4 transition-colors hover:underline"
            @click="goToReservation({ occasion: 'date-night' })"
          >
            {{ actionLabel }}
            <span aria-hidden="true">→</span>
          </button>
        </div>

        <div v-else class="mt-10">
          <button
            type="button"
            class="inline-flex items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold tracking-[0.02em] text-foreground-light underline-offset-4 transition-colors hover:underline"
            @click="goToReservation({ occasion: 'date-night' })"
          >
            {{ actionLabel }}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>
