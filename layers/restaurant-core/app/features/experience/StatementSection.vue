<script setup lang="ts">
import { SCRUB } from '../../utils/scroll-motion'

const props = defineProps<{
  title: string
  body: string
  image?: string
  imageAlt?: string
}>()

const { gsap } = useGsap()

const sectionRef = ref<HTMLElement | null>(null)
const mediaRef = ref<HTMLElement | null>(null)
const imageRef = ref<HTMLImageElement | null>(null)
const copyRef = ref<HTMLElement | null>(null)

let ctx: ReturnType<typeof gsap.context> | null = null

onMounted(() => {
  const section = sectionRef.value
  const media = mediaRef.value
  const image = imageRef.value
  const copy = copyRef.value
  if (!section || !props.image) return

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      if (image) {
        const isMobile = window.innerWidth < 768
        const imageTravel = isMobile ? 5 : 8

        gsap.set(image, {
          scale: isMobile ? 1.08 : 1.12,
          yPercent: -imageTravel * 0.7,
          force3D: true,
          transformOrigin: '50% 50%',
        })

        gsap.to(image, {
          yPercent: imageTravel,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: media || section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: SCRUB.drift,
          },
        })
      }

      if (copy) {
        gsap.fromTo(
          copy,
          { y: 28, autoAlpha: 0.85 },
          {
            y: 0,
            autoAlpha: 1,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: 'top 85%',
              end: 'top 45%',
              scrub: SCRUB.drift,
            },
          },
        )
      }
    })
  }, section)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <!--
    Light editorial beat between dark hero and dark paths —
    true 50/50: copy half + full-bleed media half.
  -->
  <section
    ref="sectionRef"
    class="relative overflow-hidden bg-surface"
    aria-label="About Route 22"
  >
    <div
      class="grid md:min-h-[min(85svh,44rem)] md:grid-cols-2"
    >
      <div
        ref="copyRef"
        class="relative z-[1] flex flex-col items-center justify-center will-change-transform px-5 py-section md:items-end md:px-10 lg:px-14 xl:px-16"
      >
        <BrandWatermark22
          class="pointer-events-none absolute -left-4 top-1/2 z-0 -translate-y-1/2 opacity-80 md:-left-6"
          tone="light"
          size="section"
        />

        <div class="relative z-[1] w-full max-w-[28rem]">
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            On Tourist Street
          </p>
          <span class="mark-rule" aria-hidden="true" />
          <h2
            class="mt-4 max-w-[12ch] font-display text-[clamp(2.4rem,4.5vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-balance text-foreground"
          >
            {{ title }}
          </h2>
          <p class="mt-5 text-base leading-[1.7] text-muted md:text-lg">
            {{ body }}
          </p>
        </div>
      </div>

      <div
        v-if="image"
        ref="mediaRef"
        class="relative aspect-[4/5] overflow-hidden bg-border/30 md:aspect-auto md:min-h-full"
      >
        <img
          ref="imageRef"
          :src="image"
          :alt="imageAlt || ''"
          class="absolute inset-0 h-full w-full object-cover will-change-transform"
          width="1200"
          height="1500"
          loading="eager"
          decoding="async"
        >
      </div>
    </div>
  </section>
</template>
