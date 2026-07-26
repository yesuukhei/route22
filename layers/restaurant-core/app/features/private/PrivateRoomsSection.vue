<script setup lang="ts">
/**
 * Thin private-rooms teaser — not the catering form.
 * Points to inquiry (/menu#catering) or reservation with occasion=private.
 */
defineProps<{
  title: string
  body: string
  image: string
  imageAlt: string
  actionLabel: string
  actionHref?: string
  note?: string
}>()

const { goToReservation } = useReservationPrefill()

function onAction(href?: string) {
  if (href) {
    void navigateTo(href)
    return
  }
  goToReservation({ occasion: 'private' })
}
</script>

<template>
  <section
    id="private"
    class="relative overflow-hidden bg-background text-foreground-light"
    aria-label="Private rooms"
  >
    <div class="relative min-h-[72svh] w-full md:min-h-[80svh]">
      <img
        :src="image"
        :alt="imageAlt"
        class="absolute inset-0 h-full w-full object-cover"
        width="1600"
        height="1200"
        loading="lazy"
        decoding="async"
      >

      <div
        class="absolute inset-0 bg-[linear-gradient(105deg,rgba(12,12,11,.9)_0%,rgba(12,12,11,.45)_48%,rgba(12,12,11,.7)_100%)]"
        aria-hidden="true"
      />
      <div
        class="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,.25)_0%,transparent_40%,rgba(12,12,11,.82)_100%)]"
        aria-hidden="true"
      />

      <div class="relative z-10 mx-auto flex min-h-[72svh] w-[min(100%-2.5rem,72rem)] flex-col justify-end pb-14 pt-24 md:min-h-[80svh] md:pb-20">
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/55">
          Private
        </p>
        <h2 class="mt-4 max-w-[14ch] font-display text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance">
          {{ title }}
        </h2>
        <p class="mt-5 max-w-[30rem] text-base leading-[1.7] text-foreground-light/72 md:text-lg">
          {{ body }}
        </p>
        <p v-if="note" class="mt-3 max-w-[30rem] text-sm text-foreground-light/50">
          {{ note }}
        </p>
        <button
          type="button"
          class="mt-8 inline-flex w-fit items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold tracking-[0.02em] text-foreground-light underline-offset-4 transition-colors hover:underline"
          @click="onAction(actionHref)"
        >
          {{ actionLabel }}
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>
  </section>
</template>
