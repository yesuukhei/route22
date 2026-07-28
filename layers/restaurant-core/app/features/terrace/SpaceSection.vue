<script setup lang="ts">
import { SCRUB } from '../../utils/scroll-motion'

const props = defineProps<{
  title: string
  description: string
  indoor: {
    title: string
    body: string
    image: string
    imageAlt: string
    video?: string
  }
  terrace: {
    title: string
    body: string
    image: string
    imageAlt: string
    video?: string
  }
}>()

const { gsap, ScrollTrigger } = useGsap()

const beats = computed(() => [
  {
    id: 'indoor',
    index: '01',
    title: props.indoor.title,
    body: props.indoor.body,
    image: props.indoor.image,
    imageAlt: props.indoor.imageAlt,
    video: props.indoor.video,
  },
  {
    id: 'terrace',
    index: '02',
    title: props.terrace.title,
    body: props.terrace.body,
    image: props.terrace.image,
    imageAlt: props.terrace.imageAlt,
    video: props.terrace.video,
  },
])

const activeIndex = ref(0)
const sectionRef = ref<HTMLElement | null>(null)
const storyRef = ref<HTMLElement | null>(null)
const frameRef = ref<HTMLElement | null>(null)
const imageEls = ref<(HTMLImageElement | HTMLVideoElement)[]>([])
const beatEls = ref<HTMLElement[]>([])
const copyEls = ref<HTMLElement[]>([])
const copyColumnRef = ref<HTMLElement | null>(null)
const mobileImageEls = ref<(HTMLImageElement | HTMLVideoElement)[]>([])
const progressRef = ref<HTMLElement | null>(null)

let ctx: ReturnType<typeof gsap.context> | null = null

/** Keep images oversized so y-parallax never shows empty edges. */
const PARALLAX_SCALE = 1.22

function setImageRef(el: unknown, index: number) {
  if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement) {
    imageEls.value[index] = el
    if (el instanceof HTMLVideoElement) {
      el.muted = true
      void el.play().catch(() => {})
    }
  }
}

function setMobileImageRef(el: unknown, index: number) {
  if (el instanceof HTMLImageElement || el instanceof HTMLVideoElement) {
    mobileImageEls.value[index] = el
    if (el instanceof HTMLVideoElement) {
      el.muted = true
      void el.play().catch(() => {})
    }
  }
}

function setBeatRef(el: unknown, index: number) {
  if (el instanceof HTMLElement) beatEls.value[index] = el
}

function setCopyRef(el: unknown, index: number) {
  if (el instanceof HTMLElement) copyEls.value[index] = el
}

function showBeat(index: number) {
  if (activeIndex.value === index) return
  activeIndex.value = index

  const images = imageEls.value.filter(Boolean)
  const copies = copyEls.value.filter(Boolean)

  // Opacity only — scale stays oversized for parallax headroom.
  images.forEach((img, i) => {
    gsap.to(img, {
      autoAlpha: i === index ? 1 : 0,
      duration: 0.7,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  })

  // Opacity only — vertical motion is owned by the column parallax.
  copies.forEach((copy, i) => {
    gsap.to(copy, {
      autoAlpha: i === index ? 1 : 0.35,
      duration: 0.55,
      ease: 'power2.out',
      overwrite: 'auto',
    })
  })
}

onMounted(() => {
  const section = sectionRef.value
  if (!section) return

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    // Desktop: sticky story + parallax depth inside the frame
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const setup = () => {
        const story = storyRef.value
        const frame = frameRef.value
        const images = imageEls.value.filter(Boolean)
        const beatsLocal = beatEls.value.filter(Boolean)
        const copies = copyEls.value.filter(Boolean)
        const progressEl = progressRef.value

        if (!story || !frame || images.length < 2 || beatsLocal.length < 2) return

        gsap.set(images, {
          autoAlpha: 0,
          scale: PARALLAX_SCALE,
          yPercent: -10,
          force3D: true,
          transformOrigin: '50% 50%',
        })
        gsap.set(images[0]!, { autoAlpha: 1 })
        gsap.set(copies, { autoAlpha: 0.35 })
        if (copies[0]) gsap.set(copies[0], { autoAlpha: 1 })
        if (progressEl) gsap.set(progressEl, { scaleX: 0, transformOrigin: 'left center' })

        // Image drifts slower than scroll = depth
        gsap.to(images, {
          yPercent: 10,
          ease: 'none',
          force3D: true,
          scrollTrigger: {
            trigger: story,
            start: 'top bottom',
            end: 'bottom top',
            scrub: SCRUB.drift,
          },
        })

        // Copy column drifts opposite the photo for layered depth
        if (copyColumnRef.value) {
          gsap.fromTo(
            copyColumnRef.value,
            { y: 28 },
            {
              y: -16,
              ease: 'none',
              force3D: true,
              scrollTrigger: {
                trigger: story,
                start: 'top bottom',
                end: 'bottom top',
                scrub: SCRUB.drift,
              },
            },
          )
        }

        if (progressEl) {
          gsap.to(progressEl, {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: story,
              start: 'top 70%',
              end: 'bottom 40%',
              scrub: SCRUB.drift,
            },
          })
        }

        beatsLocal.forEach((beat, index) => {
          ScrollTrigger.create({
            trigger: beat,
            start: 'top 60%',
            end: 'bottom 40%',
            onEnter: () => showBeat(index),
            onEnterBack: () => showBeat(index),
          })
        })

        ScrollTrigger.refresh()
      }

      void nextTick(setup)

      return () => {
        activeIndex.value = 0
      }
    })

    // Mobile: soft parallax on each stacked image (no pin)
    mm.add('(max-width: 767px) and (prefers-reduced-motion: no-preference)', () => {
      void nextTick(() => {
        const mobiles = mobileImageEls.value.filter(Boolean)
        mobiles.forEach((img) => {
          const article = img.closest('article')
          if (!article) return

          gsap.set(img, {
            scale: 1.18,
            yPercent: -8,
            force3D: true,
          })

          gsap.to(img, {
            yPercent: 8,
            ease: 'none',
            force3D: true,
            scrollTrigger: {
              trigger: article,
              start: 'top bottom',
              end: 'bottom top',
              scrub: SCRUB.drift,
            },
          })
        })
      })
    })
  }, section)
})

onUnmounted(() => {
  ctx?.revert()
  ctx = null
})
</script>

<template>
  <section
    id="space"
    ref="sectionRef"
    class="bg-surface"
  >
    <!-- Title strip: oversized type, minimal chrome -->
    <div class="mx-auto w-[min(100%-2.5rem,72rem)] pt-section">
      <MotionReveal>
        <h2 class="max-w-[10ch] font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-balance">
          {{ title }}
        </h2>
        <p class="mt-6 max-w-[28rem] text-base leading-[1.7] text-muted md:text-lg">
          {{ description }}
        </p>
      </MotionReveal>
    </div>

    <!-- Desktop: edge-aware sticky story -->
    <div
      ref="storyRef"
      class="mt-16 hidden md:grid md:grid-cols-12 md:items-start md:gap-0"
    >
      <div
        ref="frameRef"
        class="relative sticky top-header col-span-7 h-[min(85vh,46rem)] overflow-hidden rounded-3xl bg-border/40 lg:col-span-7"
      >
        <template v-for="(beat, index) in beats" :key="beat.id">
          <video
            v-if="beat.video"
            :ref="(el) => setImageRef(el, index)"
            class="absolute inset-0 h-full w-full object-cover will-change-transform"
            :poster="beat.image"
            :aria-label="beat.imageAlt"
            autoplay
            muted
            loop
            playsinline
            webkit-playsinline
            preload="metadata"
            disablepictureinpicture
          >
            <source :src="beat.video" type="video/mp4">
          </video>
          <img
            v-else
            :ref="(el) => setImageRef(el, index)"
            :src="beat.image"
            :alt="beat.imageAlt"
            class="absolute inset-0 h-full w-full object-cover will-change-transform"
            width="1400"
            height="1050"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
            referrerpolicy="no-referrer"
          >
        </template>

        <div
          class="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background/50 to-transparent"
          aria-hidden="true"
        />

        <div class="absolute bottom-6 left-6 right-6 text-foreground-light">
          <p class="font-display text-xs font-semibold tracking-[0.2em] uppercase">
            {{ beats[activeIndex]?.index }} — {{ beats[activeIndex]?.title }}
          </p>
          <div class="mt-3 h-px w-24 overflow-hidden bg-foreground-light/25" aria-hidden="true">
            <div
              ref="progressRef"
              class="h-full w-full origin-left scale-x-0 bg-foreground-light will-change-transform"
            />
          </div>
        </div>
      </div>

      <div ref="copyColumnRef" class="col-span-5 min-w-0 self-stretch px-8 lg:px-12 will-change-transform">
        <article
          v-for="(beat, index) in beats"
          :key="beat.id"
          :ref="(el) => setBeatRef(el, index)"
          class="flex min-h-[75vh] flex-col justify-center py-20 lg:min-h-[85vh]"
        >
          <div
            :ref="(el) => setCopyRef(el, index)"
            class="will-change-transform"
          >
            <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">
              {{ beat.index }}
            </p>
            <h3 class="mt-5 font-display text-[clamp(2.75rem,5vw,4.25rem)] font-extrabold leading-[0.95] tracking-[-0.045em]">
              {{ beat.title }}
            </h3>
            <p class="mt-6 max-w-[22rem] text-base leading-[1.75] text-muted md:text-lg">
              {{ beat.body }}
            </p>
          </div>
        </article>
      </div>
    </div>

    <!-- Mobile: stacked frames -->
    <div class="mt-14 grid gap-16 px-5 pb-section md:hidden">
      <article
        v-for="(beat, index) in beats"
        :key="`stack-${beat.id}`"
        class="min-w-0"
      >
        <div class="relative aspect-[4/3] overflow-hidden rounded-3xl bg-border/40">
          <video
            v-if="beat.video"
            :ref="(el) => setMobileImageRef(el, index)"
            class="absolute inset-0 h-full w-full object-cover will-change-transform"
            :poster="beat.image"
            :aria-label="beat.imageAlt"
            autoplay
            muted
            loop
            playsinline
            webkit-playsinline
            preload="metadata"
            disablepictureinpicture
          >
            <source :src="beat.video" type="video/mp4">
          </video>
          <img
            v-else
            :ref="(el) => setMobileImageRef(el, index)"
            :src="beat.image"
            :alt="beat.imageAlt"
            class="absolute inset-0 h-full w-full object-cover will-change-transform"
            width="1200"
            height="900"
            :loading="index === 0 ? 'eager' : 'lazy'"
            decoding="async"
          >
        </div>
        <p class="mt-6 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">{{ beat.index }}</p>
        <h3 class="mt-3 font-display text-4xl font-extrabold tracking-[-0.04em]">{{ beat.title }}</h3>
        <p class="mt-4 max-w-[28rem] text-base leading-[1.7] text-muted">{{ beat.body }}</p>
      </article>
    </div>
  </section>
</template>
