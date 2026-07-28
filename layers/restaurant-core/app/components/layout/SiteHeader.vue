<script setup lang="ts">
import { motion } from 'motion-v'
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useReservationPrefill } from '../../composables/useReservationPrefill'
import type { NavItem } from '../../types/restaurant'
import { EASE_EDITORIAL } from '../../utils/motion-presets'

const props = defineProps<{
  brand: string
  logo?: string
  nav: NavItem[]
  reserveHref?: string
}>()

const { t } = useI18n()
const route = useRoute()
const localePath = useLocalePath()
const getRouteBaseName = useRouteBaseName()
const { goToReservation } = useReservationPrefill()
const { hideAmount, goToTop, reset: resetHeaderHide } = useHeroPinHeader()

const open = ref(false)
const scrolled = ref(false)
/** Hide chrome while scrolling down; reveal on scroll up. */
const directionHidden = ref(false)

let lastY = 0
const TOP_REVEAL = 48
const DELTA = 8

/** Transparent-over-hero on home; dark theater chrome on /menu. */
const isHome = computed(() => getRouteBaseName(route) === 'index')
const isMenu = computed(() => getRouteBaseName(route) === 'menu')

/**
 * Header surface tone:
 * - transparent: over dark hero / menu theater
 * - dark: solid dark glass (menu scrolled, mobile open)
 * - light: cream solid (home scrolled, other pages)
 */
const chrome = computed<'transparent' | 'dark' | 'light'>(() => {
  if (open.value) return 'dark'
  if (isMenu.value) return scrolled.value ? 'dark' : 'transparent'
  if (isHome.value) return scrolled.value ? 'light' : 'transparent'
  return 'light'
})

/** Light-on-dark nav / marks (transparent or dark chrome). */
const onDark = computed(() => chrome.value !== 'light')

/**
 * Hero pin fade only on home.
 * Elsewhere: slide away on scroll down, return on scroll up.
 */
const headerStyle = computed(() => {
  if (open.value) {
    return {
      opacity: '1',
      transform: 'translate3d(0, 0, 0)',
      pointerEvents: 'auto' as const,
    }
  }

  if (isHome.value) {
    const pin = hideAmount.value
    if (pin > 0.02) {
      return {
        opacity: String(1 - pin),
        transform: `translate3d(0, ${pin * -12}px, 0)`,
        pointerEvents: (pin > 0.85 ? 'none' : 'auto') as 'none' | 'auto',
      }
    }
  }

  return {
    opacity: '1',
    transform: directionHidden.value ? 'translate3d(0, -100%, 0)' : 'translate3d(0, 0, 0)',
    pointerEvents: (directionHidden.value ? 'none' : 'auto') as 'none' | 'auto',
  }
})

const headerAriaHidden = computed(() => {
  if (open.value) return false
  if (isHome.value && hideAmount.value > 0.85) return true
  return directionHidden.value
})

const primaryNav = computed(() =>
  props.nav.filter(
    (item) => item.href !== '#reservation' && item.label.toLowerCase() !== 'reserve',
  ),
)

const homePath = computed(() => localePath('/'))

function onScroll() {
  const y = window.scrollY
  scrolled.value = y > 24

  if (open.value) {
    directionHidden.value = false
    lastY = y
    return
  }

  // Let the hero pin own header visibility while it's fading (home only).
  if (isHome.value && hideAmount.value > 0.02) {
    directionHidden.value = false
    lastY = y
    return
  }

  if (y <= TOP_REVEAL) {
    directionHidden.value = false
    lastY = y
    return
  }

  const delta = y - lastY
  if (Math.abs(delta) < DELTA) return

  directionHidden.value = delta > 0
  lastY = y
}

function closeMenu() {
  open.value = false
  document.body.style.overflow = ''
}

function onReserve() {
  closeMenu()
  void nextTick(() => goToReservation())
}

function onLogoClick(event: MouseEvent) {
  closeMenu()
  if (!isHome.value) {
    event.preventDefault()
    void navigateTo(homePath.value)
    return
  }
  goToTop(event)
}

function syncForRoute() {
  if (!isHome.value) resetHeaderHide()
  directionHidden.value = false
  lastY = import.meta.client ? window.scrollY : 0
  if (import.meta.client) onScroll()
}

watch(open, (isOpen) => {
  if (isOpen) directionHidden.value = false
})

watch(
  () => route.fullPath,
  () => {
    syncForRoute()
  },
)

onMounted(() => {
  syncForRoute()
  window.addEventListener('scroll', onScroll, { passive: true })

  const { lenis } = useSmoothScroll()
  lenis?.on('scroll', onScroll)
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  const { lenis } = useSmoothScroll()
  lenis?.off('scroll', onScroll)
  document.body.style.overflow = ''
})
</script>

<template>
  <header
    class="sticky top-0 z-50 will-change-transform transition-[transform,opacity] duration-300 ease-out"
    :style="headerStyle"
    :aria-hidden="headerAriaHidden"
  >
    <div
      :class="[
        'box-border h-header border-b transition-[background-color,border-color,backdrop-filter,color] duration-300',
        chrome === 'light' && 'border-border/80 bg-surface/95 text-foreground backdrop-blur-md',
        chrome === 'dark' && 'border-foreground-light/10 bg-background/95 text-foreground-light backdrop-blur-md',
        chrome === 'transparent' && 'border-transparent bg-transparent text-foreground-light',
      ]"
    >
      <!-- Centered logo: nav left · mark center · Reserve + lang right -->
      <div class="mx-auto grid h-full w-full max-w-6xl grid-cols-[1fr_auto_1fr] items-center gap-3 px-4 md:px-6">
        <div class="flex min-w-0 items-center justify-start">
          <nav class="hidden items-center gap-6 lg:flex" :aria-label="t('nav.primary')">
            <NuxtLink
              v-for="item in primaryNav"
              :key="item.href"
              :to="item.href"
              :class="[
                'text-[0.8125rem] font-medium tracking-[0.02em] no-underline transition-colors',
                onDark
                  ? 'text-foreground-light/70 hover:text-foreground-light'
                  : 'text-muted hover:text-foreground',
              ]"
            >
              {{ item.label }}
            </NuxtLink>
          </nav>

          <button
            type="button"
            class="inline-flex h-10 w-10 items-center justify-center rounded-full border lg:hidden"
            :class="onDark ? 'border-foreground-light/35 text-foreground-light' : 'border-border text-foreground'"
            :aria-expanded="open"
            aria-controls="mobile-menu"
            :aria-label="open ? t('nav.closeMenu') : t('nav.openMenu')"
            @click="open = !open"
          >
            <span class="sr-only">{{ open ? t('nav.closeMenu') : t('nav.openMenu') }}</span>
            <span class="relative block h-3 w-4" aria-hidden="true">
              <span
                :class="[
                  'absolute left-0 block h-px w-4 transition-transform duration-200',
                  onDark ? 'bg-foreground-light' : 'bg-foreground',
                  open ? 'top-1.5 rotate-45' : 'top-0',
                ]"
              />
              <span
                :class="[
                  'absolute left-0 top-1.5 block h-px w-4 transition-opacity duration-200',
                  onDark ? 'bg-foreground-light' : 'bg-foreground',
                  open ? 'opacity-0' : 'opacity-100',
                ]"
              />
              <span
                :class="[
                  'absolute left-0 block h-px w-4 transition-transform duration-200',
                  onDark ? 'bg-foreground-light' : 'bg-foreground',
                  open ? 'top-1.5 -rotate-45' : 'top-3',
                ]"
              />
            </span>
          </button>
        </div>

        <NuxtLink
          :to="homePath"
          class="flex items-center justify-center no-underline"
          :aria-label="brand"
          @click="onLogoClick"
        >
          <motion.img
            v-if="logo"
            :src="logo"
            :alt="brand"
            width="56"
            height="56"
            class="h-14 w-14 rounded-full object-cover shadow-[0_0_0_1px_rgba(255,255,255,0.14)]"
            :initial="{ opacity: 0, scale: 0.9 }"
            :animate="{ opacity: 1, scale: 1 }"
            :transition="{ duration: 0.55, ease: EASE_EDITORIAL }"
            :while-hover="{ scale: 1.04 }"
          />
          <span
            v-else
            :class="[
              'font-display text-xl font-extrabold tracking-[-0.045em] md:text-2xl',
              onDark ? 'text-foreground-light' : 'text-foreground',
            ]"
          >
            {{ brand }}
          </span>
        </NuxtLink>

        <div class="flex items-center justify-end gap-2 sm:gap-3">
          <!-- Keep language toggle visible while the mobile menu is open -->
          <LocaleSwitcher :on-dark="onDark || open" />

          <div
            class="transition-opacity"
            :class="open && 'pointer-events-none opacity-0 lg:pointer-events-auto lg:opacity-100'"
          >
            <UiButton
              :variant="onDark || open ? 'light' : 'primary'"
              size="sm"
              @click="onReserve"
            >
              {{ t('chrome.reserve') }}
            </UiButton>
          </div>
        </div>
      </div>
    </div>
  </header>

  <ClientOnly>
    <MobileNav :open="open" :nav="nav" @close="closeMenu" />
  </ClientOnly>
</template>
