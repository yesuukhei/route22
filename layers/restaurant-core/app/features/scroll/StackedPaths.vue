<script setup lang="ts">
import type { PathCard } from '../../types/content'
import { SCRUB } from '../../utils/scroll-motion'

const props = defineProps<{
  title: string
  description: string
  cards: PathCard[]
}>()

const { goToReservation } = useReservationPrefill()
const { gsap, ScrollTrigger } = useGsap()

const sectionRef = ref<HTMLElement | null>(null)
const stageRef = ref<HTMLElement | null>(null)
const cardEls = ref<HTMLElement[]>([])
const activeIndex = ref(0)

const progressLabel = computed(() => {
  const current = String(activeIndex.value + 1).padStart(2, '0')
  const total = String(props.cards.length).padStart(2, '0')
  return `${current} / ${total}`
})

let ctx: ReturnType<typeof gsap.context> | null = null

function setCardRef(el: unknown, index: number) {
  if (el instanceof HTMLElement) cardEls.value[index] = el
}

function onAction(card: PathCard) {
  if (card.href) {
    if (card.href.startsWith('/')) {
      void navigateTo(card.href)
      return
    }
    const target = document.querySelector(card.href)
    if (target instanceof HTMLElement) {
      const { scrollTo } = useSmoothScroll()
      scrollTo(target)
      history.replaceState(null, '', card.href)
      return
    }
  }
  goToReservation({
    seating: card.seating,
    occasion: card.occasion,
  })
}

onMounted(() => {
  const section = sectionRef.value
  const stage = stageRef.value
  if (!section || !stage || props.cards.length < 2) return

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia()

    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
      const cards = cardEls.value.filter(Boolean)
      if (cards.length < 2) return

      cards.forEach((card, i) => {
        gsap.set(card, {
          zIndex: cards.length - i,
          yPercent: i * 5,
          scale: i === 0 ? 1 : 0.985,
          transformOrigin: '50% 100%',
          force3D: true,
        })
      })

      const tl = gsap.timeline({
        defaults: { ease: 'none', force3D: true },
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${(cards.length - 1) * 90}%`,
          pin: true,
          scrub: SCRUB.pin,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const next = Math.min(
              cards.length - 1,
              Math.round(self.progress * (cards.length - 1)),
            )
            if (activeIndex.value !== next) activeIndex.value = next
          },
        },
      })

      cards.forEach((card, i) => {
        if (i === cards.length - 1) return
        tl.to(card, { yPercent: -112, scale: 0.96 }, i)
        const next = cards[i + 1]
        if (next) tl.to(next, { yPercent: 0, scale: 1 }, i)
      })

      const imgs = stage.querySelectorAll('img')
      let pending = imgs.length
      const refresh = () => ScrollTrigger.refresh()

      if (!pending) {
        refresh()
        return
      }

      const done = () => {
        pending -= 1
        if (pending <= 0) refresh()
      }

      imgs.forEach((img) => {
        if (img.complete) done()
        else {
          img.addEventListener('load', done, { once: true })
          img.addEventListener('error', done, { once: true })
        }
      })
    })

    mm.add('(min-width: 768px) and (prefers-reduced-motion: reduce)', () => {
      const cards = cardEls.value.filter(Boolean)
      cards.forEach((card, i) => {
        gsap.set(card, {
          zIndex: cards.length - i,
          yPercent: i * 3,
          clearProps: i === 0 ? 'transform' : undefined,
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
    id="paths"
    ref="sectionRef"
    class="relative overflow-x-clip bg-[#121211] text-foreground-light"
    aria-label="Wine, private rooms, and terrace"
  >
    <h2 class="sr-only">
      {{ title }}
    </h2>

    <!-- Desktop: quiet eyebrow only -->
    <div class="pointer-events-none absolute inset-x-0 top-0 z-20 hidden px-5 pt-12 md:block">
      <div class="mx-auto w-full max-w-6xl">
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/55">
          The rooms
        </p>
      </div>
    </div>

    <!-- Desktop pin stage -->
    <div
      ref="stageRef"
      class="relative hidden h-svh w-full md:block"
    >
      <article
        v-for="(card, index) in cards"
        :key="card.id"
        :ref="(el) => setCardRef(el, index)"
        class="absolute inset-0 overflow-hidden bg-[#1c1c1a] will-change-transform [backface-visibility:hidden] [contain:paint]"
      >
        <img
          :src="card.image"
          :alt="card.imageAlt"
          class="absolute inset-0 h-full w-full object-cover"
          width="1600"
          height="1200"
          :loading="index === 0 ? 'eager' : 'lazy'"
          decoding="async"
        >

        <!-- Light grade — keep brick / flowers / light readable -->
        <div
          class="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,.18)_0%,rgba(12,12,11,.02)_38%,rgba(12,12,11,.28)_72%,rgba(12,12,11,.62)_100%)]"
          aria-hidden="true"
        />

        <div class="absolute inset-x-0 bottom-0 z-10 mx-auto flex w-full max-w-6xl items-end justify-between gap-8 px-5 pb-14 pt-40">
          <div class="min-w-0 max-w-[34rem]">
            <h3 class="font-display text-[clamp(3.5rem,8vw,6.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em]">
              {{ card.title }}
            </h3>
            <p class="mt-4 max-w-[26rem] text-base leading-relaxed text-foreground-light/78 md:text-lg">
              {{ card.body }}
            </p>
            <button
              type="button"
              class="pointer-events-auto mt-6 inline-flex w-fit items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold tracking-[0.02em] text-foreground-light underline-offset-4 transition-colors hover:underline"
              @click="onAction(card)"
            >
              {{ card.actionLabel }}
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </article>

      <p
        class="pointer-events-none absolute bottom-14 right-5 z-30 font-display text-sm font-semibold tracking-[0.08em] text-foreground-light/60 lg:right-[max(1.25rem,calc((100%-72rem)/2+1.25rem))]"
        aria-live="polite"
      >
        {{ progressLabel }}
      </p>
    </div>

    <!-- Mobile: quieter chapters -->
    <div class="md:hidden">
      <div class="px-5 pb-6 pt-12">
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/55">
          The rooms
        </p>
        <p class="mt-3 max-w-[26rem] text-sm leading-relaxed text-foreground-light/65">
          {{ description }}
        </p>
      </div>

      <article
        v-for="(card, index) in cards"
        :key="`m-${card.id}`"
        class="relative min-h-[78svh] overflow-hidden"
      >
        <img
          :src="card.image"
          :alt="card.imageAlt"
          class="absolute inset-0 h-full w-full object-cover"
          width="1200"
          height="900"
          :loading="index === 0 ? 'eager' : 'lazy'"
          decoding="async"
        >
        <div
          class="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,.06)_0%,rgba(12,12,11,.55)_100%)]"
          aria-hidden="true"
        />
        <div class="relative z-10 flex min-h-[78svh] flex-col justify-end px-5 pb-10 pt-24">
          <p class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-light/55">
            {{ card.index }} / {{ String(cards.length).padStart(2, '0') }}
          </p>
          <h3 class="mt-3 font-display text-[clamp(3rem,14vw,4rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
            {{ card.title }}
          </h3>
          <p class="mt-3 max-w-[26rem] text-base leading-relaxed text-foreground-light/78">
            {{ card.body }}
          </p>
          <button
            type="button"
            class="mt-6 inline-flex w-fit items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold tracking-[0.02em] text-foreground-light underline-offset-4 hover:underline"
            @click="onAction(card)"
          >
            {{ card.actionLabel }}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </article>
    </div>
  </section>
</template>
