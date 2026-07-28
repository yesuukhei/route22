<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { useGsap } from '../../composables/useGsap'
import { useHeroPinHeader } from '../../composables/useHeroPinHeader'
import { useReservationPrefill } from '../../composables/useReservationPrefill'
import { useRestaurant } from '../../composables/useRestaurant'
import { SCRUB } from '../../utils/scroll-motion'

const props = defineProps<{
  /** Optional override; defaults to restaurant name from app config. */
  brand?: string
  headline: string
  body?: string
  /** Small supporting line under the brand (e.g. since-year tagline). */
  tagline?: string
  image: string
  imageAlt: string
  /** Optional muted loop video; `image` is the poster. */
  video?: string
  primaryLabel: string
  secondaryLabel: string
  secondaryHref: string
}>()

const { restaurant } = useRestaurant()
const { goToReservation } = useReservationPrefill()
const { gsap } = useGsap()
const { setHideAmount, reset: resetHeaderHide } = useHeroPinHeader()

const brandName = computed(() => props.brand || restaurant.value.name)
const socialLinks = computed(() => restaurant.value.social || [])

const sectionRef = ref<HTMLElement | null>(null)
const frameRef = ref<HTMLElement | null>(null)
const mediaRef = ref<HTMLImageElement | HTMLVideoElement | null>(null)
const overlayRef = ref<HTMLElement | null>(null)
const contentRef = ref<HTMLElement | null>(null)
const brandRef = ref<HTMLElement | null>(null)
const taglineRef = ref<HTMLElement | null>(null)
const titleRef = ref<HTMLElement | null>(null)
const bodyRef = ref<HTMLElement | null>(null)
const ctaRef = ref<HTMLElement | null>(null)

const contentInteractive = ref(true)
let ctx: ReturnType<typeof gsap.context> | null = null

onMounted(() => {
  const section = sectionRef.value
  const frame = frameRef.value
  const media = mediaRef.value
  const overlay = overlayRef.value
  const content = contentRef.value
  const brand = brandRef.value
  const tagline = taglineRef.value
  const title = titleRef.value
  const body = bodyRef.value
  const cta = ctaRef.value

  if (media instanceof HTMLVideoElement) {
    media.muted = true
    void media.play().catch(() => {})
  }

  if (!section || !frame || !media || !overlay || !content || !brand || !title || !cta) {
    return
  }

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    // Desktop pin/scrub only — mobile stays a calm static hero (better tap + scroll UX).
    mm.add(
      '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      () => {
        gsap.set(frame, { transformOrigin: 'center center', force3D: true })
        gsap.set(media, {
          scale: 1.1,
          transformOrigin: 'center center',
          force3D: true,
        })
        gsap.set(overlay, { opacity: 0.55 })

        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=140%',
            pin: true,
            scrub: SCRUB.pin,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self: { progress: number; isActive: boolean }) => {
              contentInteractive.value = self.progress < 0.38

              if (!self.isActive) {
                setHideAmount(0)
                return
              }

              setHideAmount(Math.min(1, self.progress / 0.14))
            },
            onLeave: () => setHideAmount(0),
            onLeaveBack: () => setHideAmount(0),
          },
        })

        tl.to(frame, { scale: 0.88 }, 0)
          .to(media, { scale: 1.2 }, 0)
          .to(overlay, { opacity: 0.32 }, 0)
          .to(content, { y: -72 }, 0)
          .to(brand, { autoAlpha: 0 }, 0.08)
          .to(title, { autoAlpha: 0 }, 0.14)
          .to(cta, { autoAlpha: 0 }, 0.22)

        if (tagline) tl.to(tagline, { autoAlpha: 0 }, 0.1)
        if (body) tl.to(body, { autoAlpha: 0 }, 0.1)

        return () => {
          contentInteractive.value = true
          resetHeaderHide()
        }
      },
    )
  }, section)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
  resetHeaderHide()
})
</script>

<template>
  <section
    id="top"
    ref="sectionRef"
    class="relative -mt-header bg-surface"
    aria-label="Introduction"
  >
    <div
      class="relative flex h-svh items-center justify-center overflow-hidden bg-surface"
    >
      <div
        ref="frameRef"
        class="relative h-full w-full overflow-hidden will-change-transform"
      >
        <video
          v-if="video"
          ref="mediaRef"
          class="absolute inset-0 h-full w-full object-cover will-change-transform"
          :poster="image"
          :aria-label="imageAlt"
          autoplay
          muted
          loop
          playsinline
          webkit-playsinline
          preload="auto"
          disablepictureinpicture
        >
          <source :src="video" type="video/mp4">
        </video>
        <img
          v-else
          ref="mediaRef"
          :src="image"
          :alt="imageAlt"
          class="absolute inset-0 h-full w-full object-cover will-change-transform"
          width="1920"
          height="1080"
          fetchpriority="high"
          decoding="async"
          referrerpolicy="no-referrer"
        >

        <div
          ref="overlayRef"
          class="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,17,.28)_0%,rgba(18,18,17,.22)_38%,rgba(18,18,17,.72)_76%,rgba(18,18,17,.92)_100%)]"
          aria-hidden="true"
        />

        <div
          ref="contentRef"
          class="relative z-10 mx-auto flex h-full w-full max-w-4xl flex-col items-center justify-end px-5 pb-24 pt-header text-center text-foreground-light will-change-transform md:justify-center md:pb-28 md:pt-24"
          :class="contentInteractive ? 'pointer-events-auto' : 'pointer-events-none'"
        >
          <!-- Brand is the hero signal; headline stays secondary. -->
          <h1
            ref="brandRef"
            class="font-display text-[clamp(3.5rem,12vw,7.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em]"
          >
            {{ brandName }}
          </h1>

          <p
            ref="titleRef"
            class="mt-5 max-w-[22ch] font-display text-[clamp(1.35rem,3.2vw,1.85rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-balance text-foreground-light/92"
          >
            {{ headline }}
          </p>

          <p
            v-if="body"
            ref="bodyRef"
            class="mt-4 max-w-[32ch] text-base leading-relaxed text-foreground-light/72 md:text-lg"
          >
            {{ body }}
          </p>

          <div
            ref="ctaRef"
            class="mt-9 flex flex-col items-center gap-4 sm:flex-row sm:gap-6"
          >
            <UiButton variant="primary" size="lg" @click="goToReservation()">
              {{ primaryLabel }}
            </UiButton>
            <NuxtLink
              :to="secondaryHref"
              class="text-sm font-medium tracking-[0.02em] text-foreground-light/75 no-underline underline-offset-4 transition-colors hover:text-foreground-light hover:underline"
            >
              {{ secondaryLabel }}
            </NuxtLink>
          </div>

          <SiteSocialLinks
            v-if="socialLinks.length"
            class="mt-8"
            tone="light"
            :links="socialLinks"
          />
        </div>

        <p
          v-if="tagline"
          ref="taglineRef"
          class="pointer-events-none absolute inset-x-0 bottom-5 z-10 mx-auto max-w-[34ch] px-5 text-center text-sm font-medium tracking-[0.04em] text-foreground-light/65 md:bottom-7 md:text-base"
        >
          {{ tagline }}
        </p>
      </div>
    </div>
  </section>
</template>
