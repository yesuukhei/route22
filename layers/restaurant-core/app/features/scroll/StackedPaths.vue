<script setup lang="ts">
import type { PathCard } from '../../types/content'
import { SCRUB } from '../../utils/scroll-motion'

const props = defineProps<{
  title: string
  description: string
  cards: PathCard[]
  /** Small uppercase label above the stack (desktop + mobile). */
  eyebrow?: string
}>()

const eyebrowLabel = computed(() => props.eyebrow || 'Moments')
const { goToReservation } = useReservationPrefill()
const { gsap, ScrollTrigger } = useGsap()

const sectionRef = ref<HTMLElement | null>(null)
const pinRef = ref<HTMLElement | null>(null)
const stageRef = ref<HTMLElement | null>(null)
const cardEls = ref<HTMLElement[]>([])
const activeIndex = ref(0)

/**
 * Mount only one layout tree (desktop stack XOR mobile chapters).
 * CSS `hidden` / `md:block` is not enough — both MediaCover trees would load.
 * Defaults to mobile for SSR; client matchMedia swaps to desktop when needed.
 */
const isDesktop = ref(false)

const progressLabel = computed(() => {
  const current = String(activeIndex.value + 1).padStart(2, '0')
  const total = String(props.cards.length).padStart(2, '0')
  return `${current} / ${total}`
})

let ctx: ReturnType<typeof gsap.context> | null = null
let mq: MediaQueryList | null = null
let setupGen = 0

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

function headerOffsetPx() {
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue('--spacing-header')
    .trim()
  if (raw.endsWith('rem')) {
    const root = Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
    return Number.parseFloat(raw) * root
  }
  if (raw.endsWith('px')) return Number.parseFloat(raw)
  const n = Number.parseFloat(raw)
  return Number.isFinite(n) && n > 16 ? n : 72
}

function teardownDesktopMotion() {
  ctx?.revert()
  ctx = null
  ScrollTrigger.getAll().forEach((st) => {
    const trigger = st.trigger
    if (
      trigger === pinRef.value
      || trigger === stageRef.value
      || trigger === sectionRef.value
      || (trigger instanceof HTMLElement && trigger.closest?.('#paths') === sectionRef.value)
    ) {
      st.kill()
    }
  })
  cardEls.value = []
  activeIndex.value = 0
}

async function setupDesktopMotion() {
  const gen = ++setupGen
  teardownDesktopMotion()

  if (!isDesktop.value || props.cards.length < 2) return

  // Wait for v-if desktop tree + article refs.
  await nextTick()
  await nextTick()
  if (gen !== setupGen || !isDesktop.value) return

  const section = sectionRef.value
  const pin = pinRef.value
  const stage = stageRef.value
  const cards = cardEls.value.filter(Boolean)
  if (!section || !pin || !stage || cards.length < 2) return

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const headerOffset = headerOffsetPx()

  ctx = gsap.context(() => {
    if (reduceMotion) {
      cards.forEach((card, i) => {
        gsap.set(card, {
          zIndex: cards.length - i,
          yPercent: i * 3,
          clearProps: i === 0 ? 'transform' : undefined,
        })
      })
      return
    }

    cards.forEach((card, i) => {
      gsap.set(card, {
        zIndex: cards.length - i,
        yPercent: i * 5,
        scale: i === 0 ? 1 : 0.985,
        transformOrigin: '50% 100%',
        force3D: true,
      })
    })

    // Pin Moments header + stage under the site nav (keep both visible).
    const tl = gsap.timeline({
      defaults: { ease: 'none', force3D: true },
      scrollTrigger: {
        trigger: pin,
        start: () => `top ${headerOffset}px`,
        end: () => `+=${(cards.length - 1) * stage.offsetHeight}`,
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
    const refresh = () => {
      if (gen === setupGen) ScrollTrigger.refresh()
    }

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
  }, section)
}

function onMqChange(event: MediaQueryListEvent | MediaQueryList) {
  const next = event.matches
  if (next === isDesktop.value) return

  isDesktop.value = next

  if (next) void setupDesktopMotion()
  else {
    setupGen += 1
    teardownDesktopMotion()
  }
}

onMounted(() => {
  mq = window.matchMedia('(min-width: 768px)')
  isDesktop.value = mq.matches
  mq.addEventListener('change', onMqChange)
  if (isDesktop.value) void setupDesktopMotion()
})

onUnmounted(() => {
  mq?.removeEventListener('change', onMqChange)
  mq = null
  setupGen += 1
  teardownDesktopMotion()
})
</script>

<template>
  <section
    id="paths"
    ref="sectionRef"
    class="atmosphere-in relative overflow-x-clip bg-surface pb-section pt-12 md:pt-16 lg:pt-20"
    aria-label="Choose your moment"
  >
    <!-- Desktop: contained rounded stage (only mounted on md+) -->
    <div
      v-if="isDesktop"
      ref="pinRef"
      class="relative z-10"
    >
      <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">
          {{ eyebrowLabel }}
        </p>
        <span class="mark-rule" aria-hidden="true" />
        <div class="mt-5 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
          <h2
            class="max-w-[12ch] font-display text-[clamp(2.75rem,6vw,5rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-balance text-foreground"
          >
            {{ title }}
          </h2>
          <p class="max-w-[28rem] text-base leading-[1.7] text-muted lg:pb-1 lg:text-right lg:text-lg">
            {{ description }}
          </p>
        </div>

        <div
          ref="stageRef"
          class="relative mt-8 h-[min(calc(100svh-var(--spacing-header)-11rem),38rem)] overflow-hidden rounded-[1.75rem] border border-border bg-[#121211] text-foreground-light lg:mt-10 lg:rounded-[2rem]"
        >
          <article
            v-for="(card, index) in cards"
            :key="card.id"
            :ref="(el) => setCardRef(el, index)"
            class="absolute inset-0 overflow-hidden rounded-[inherit] bg-[#1c1c1a] will-change-transform [backface-visibility:hidden] [contain:paint]"
          >
            <MediaCover
              :src="card.image"
              :alt="card.imageAlt"
              :video="card.video"
              :eager="index === 0"
              :active="index === activeIndex"
            />

            <div
              class="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,.12)_0%,rgba(12,12,11,.08)_42%,rgba(12,12,11,.45)_72%,rgba(12,12,11,.78)_100%)]"
              aria-hidden="true"
            />

            <div class="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 px-8 pb-9 pt-36 lg:gap-8 lg:px-10 lg:pb-11">
              <div class="min-w-0 max-w-[36rem]">
                <p class="text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-foreground-light/55">
                  {{ card.index }}
                </p>
                <h3 class="mt-3 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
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

          <!-- Chapter progress: one rail for the stage (not per card) -->
          <ol
            class="pointer-events-none absolute bottom-9 right-8 z-20 m-0 flex list-none flex-col items-center gap-1.5 p-0 lg:bottom-11 lg:right-10"
            aria-hidden="true"
          >
            <li
              v-for="(card, i) in cards"
              :key="`tick-${card.id}`"
              class="w-1 rounded-full transition-[height,background-color,opacity] duration-300 ease-out"
              :class="i === activeIndex
                ? 'h-7 bg-foreground-light'
                : 'h-2.5 bg-foreground-light/28'"
            />
          </ol>

          <p class="sr-only" aria-live="polite">
            {{ progressLabel }}
          </p>
        </div>
      </div>
    </div>

    <!-- Mobile: quieter chapters (SSR default + below md) -->
    <div
      v-else
      class="bg-[#121211] text-foreground-light"
    >
      <div class="px-5 pb-6 pt-2">
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/55">
          {{ eyebrowLabel }}
        </p>
        <h2 class="mt-4 font-display text-[clamp(2.5rem,11vw,3.5rem)] font-extrabold leading-[0.92] tracking-[-0.05em]">
          {{ title }}
        </h2>
        <p class="mt-3 max-w-[26rem] text-sm leading-relaxed text-foreground-light/65">
          {{ description }}
        </p>
      </div>

      <article
        v-for="(card, index) in cards"
        :key="`m-${card.id}`"
        class="relative min-h-[78svh] overflow-hidden"
      >
        <!--
          active=true: MediaCover’s IntersectionObserver gates playback
          to near-viewport cards only (no all-at-once autoplay).
        -->
        <MediaCover
          :src="card.image"
          :alt="card.imageAlt"
          :video="card.video"
          :eager="index === 0"
          :active="true"
        />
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
