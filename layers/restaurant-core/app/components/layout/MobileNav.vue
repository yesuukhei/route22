<script setup lang="ts">
import { AnimatePresence, motion } from 'motion-v'
import { computed, nextTick, watch } from 'vue'
import type { NavItem } from '../../types/restaurant'
import { toTelHref } from '../../utils/phone'
import { EASE_EDITORIAL, motionPresets } from '../../utils/motion-presets'

const props = defineProps<{
  open: boolean
  nav: NavItem[]
}>()

const emit = defineEmits<{
  close: []
}>()

const { t } = useI18n()
const { prefersReducedMotion } = useMotionPreset('dialog')
const { goToReservation } = useReservationPrefill()
const { restaurant } = useRestaurant()

const items = computed(() =>
  props.nav
    .filter(
      (item) => item.href !== '#reservation' && item.label.toLowerCase() !== 'reserve',
    )
    .map((item, index) => ({
      ...item,
      index: String(index + 1).padStart(2, '0'),
    })),
)

const phone = computed(() => restaurant.value.contact.phone)
const phoneHref = computed(() => toTelHref(phone.value))

const overlay = computed(() =>
  prefersReducedMotion.value
    ? {
        initial: { opacity: 1 },
        animate: { opacity: 1 },
        exit: { opacity: 1 },
      }
    : {
        initial: motionPresets.dialog.overlay.initial,
        animate: motionPresets.dialog.overlay.enter,
        exit: motionPresets.dialog.overlay.exit,
      },
)

const listVariants = computed(() =>
  prefersReducedMotion.value
    ? {
        hidden: {},
        visible: { transition: { staggerChildren: 0 } },
      }
    : {
        hidden: {},
        visible: {
          transition: { staggerChildren: 0.08, delayChildren: 0.1 },
        },
      },
)

const linkVariants = computed(() =>
  prefersReducedMotion.value
    ? {
        hidden: { opacity: 1, y: 0 },
        visible: { opacity: 1, y: 0 },
      }
    : {
        hidden: { opacity: 0, y: 28 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.5, ease: EASE_EDITORIAL },
        },
      },
)

watch(
  () => props.open,
  (isOpen) => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
  },
)

function close() {
  emit('close')
}

function onSelect(href: string) {
  close()
  void nextTick(() => {
    if (href.startsWith('/')) {
      void navigateTo(href)
      return
    }
    const { scrollTo } = useSmoothScroll()
    scrollTo(href)
    history.replaceState(null, '', href)
  })
}

function onReserve() {
  close()
  void nextTick(() => goToReservation())
}
</script>

<template>
  <Teleport to="body">
    <AnimatePresence>
      <motion.div
        v-if="open"
        id="mobile-menu"
        class="fixed inset-0 z-40 flex flex-col bg-[#121211] text-foreground-light lg:hidden"
        role="dialog"
        aria-modal="true"
        :aria-label="t('nav.site')"
        :initial="overlay.initial"
        :animate="overlay.animate"
        :exit="overlay.exit"
      >
        <!-- Offset for sticky header controls -->
        <div class="flex min-h-0 flex-1 flex-col px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-header">
          <p class="pt-2 text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/45">
            {{ t('nav.menuEyebrow') }}
          </p>

          <motion.nav
            class="mt-6 flex min-h-0 flex-1 flex-col justify-center gap-1"
            :aria-label="t('nav.mobile')"
            :initial="'hidden'"
            :animate="'visible'"
            :variants="listVariants"
          >
            <motion.a
              v-for="item in items"
              :key="item.href"
              :href="item.href"
              class="group flex items-baseline gap-4 py-2 no-underline"
              :variants="linkVariants"
              :while-hover="prefersReducedMotion ? undefined : { x: 8 }"
              :transition="{ duration: 0.25, ease: EASE_EDITORIAL }"
              @click.prevent="onSelect(item.href)"
            >
              <span class="w-8 shrink-0 font-display text-sm font-semibold tracking-[0.08em] text-foreground-light/35">
                {{ item.index }}
              </span>
              <span class="font-display text-[clamp(2.75rem,12vw,3.75rem)] font-extrabold leading-[0.95] tracking-[-0.055em] text-foreground-light transition-colors group-active:text-foreground-light/70">
                {{ item.label }}
              </span>
            </motion.a>
          </motion.nav>

          <div class="mt-auto grid gap-4 border-t border-foreground-light/12 pt-6">
            <button
              type="button"
              class="inline-flex w-full items-center justify-center rounded-full border border-primary bg-primary px-6 py-4 font-sans text-base font-semibold tracking-[0.01em] text-foreground-light transition-colors hover:bg-primary/90 active:bg-primary/85"
              @click="onReserve"
            >
              {{ t('chrome.reserveTable') }}
            </button>
            <a
              v-if="phoneHref"
              :href="phoneHref"
              class="text-center text-sm font-medium tracking-[0.02em] text-foreground-light/55 no-underline underline-offset-4 hover:text-foreground-light hover:underline"
            >
              {{ t('chrome.call', { phone }) }}
            </a>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  </Teleport>
</template>
