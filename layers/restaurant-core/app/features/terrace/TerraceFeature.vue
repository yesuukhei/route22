<script setup lang="ts">
defineProps<{
  title: string
  support: string
  actionLabel: string
  image: string
  imageAlt: string
}>()

const { goToReservation } = useReservationPrefill()
</script>

<template>
  <section id="terrace" class="relative flex min-h-[min(80vh,44rem)] items-end bg-background text-foreground-light">
    <div class="absolute inset-0" aria-hidden="false">
      <img
        :src="image"
        :alt="imageAlt"
        class="h-full w-full object-cover"
        width="1920"
        height="1080"
        loading="lazy"
        decoding="async"
      >
      <div class="absolute inset-0 bg-[linear-gradient(180deg,rgba(23,20,19,.2)_0%,rgba(23,20,19,.72)_100%),linear-gradient(90deg,rgba(23,20,19,.55)_0%,transparent_55%)]" />
    </div>
    <div class="relative z-1 mx-auto w-[min(100%-2rem,72rem)] max-w-[36rem] py-[clamp(3rem,8vw,5rem)]">
      <MotionReveal>
        <p class="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-foreground-light/70">Terrace</p>
        <h2 class="mt-3 font-display text-[clamp(2.25rem,5vw,3.75rem)] text-balance">{{ title }}</h2>
        <p class="my-4 mb-6 max-w-[26rem] text-[1.0625rem] leading-[1.7] text-foreground-light/80">{{ support }}</p>
        <UiButton variant="light" size="lg" @click="goToReservation({ seating: 'terrace' })">
          {{ actionLabel }}
        </UiButton>
      </MotionReveal>
    </div>
  </section>
</template>

