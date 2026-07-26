<script setup lang="ts">
import { AnimatePresence, motion } from 'motion-v'
import type { MenuCategory, MenuItem } from '../../types/menu'
import { formatMenuPrice } from '../../utils/menu'
import { EASE_EDITORIAL } from '../../utils/motion-presets'

const props = withDefaults(
  defineProps<{
    categories: MenuCategory[]
    /** When false, hide the category pill row (single-category contexts). */
    showCategoryTabs?: boolean
  }>(),
  { showCategoryTabs: true },
)

const activeId = ref(props.categories[0]?.id || '')
const { prefersReducedMotion } = useMotionPreset('minimal')

const activeCategory = computed(
  () => props.categories.find(c => c.id === activeId.value) || props.categories[0],
)

const showTabs = computed(
  () => props.showCategoryTabs && props.categories.length > 1,
)

watch(
  () => props.categories,
  (cats) => {
    if (!cats.find(c => c.id === activeId.value)) {
      activeId.value = cats[0]?.id || ''
    }
  },
)

function priceLabel(item: MenuItem) {
  return formatMenuPrice(item.price, item.currency)
}
</script>

<template>
  <div>
    <div
      v-if="showTabs"
      class="flex flex-wrap gap-x-2 gap-y-3"
      role="tablist"
      aria-label="Menu categories"
    >
      <button
        v-for="category in categories"
        :key="category.id"
        type="button"
        role="tab"
        :class="[
          'min-h-12 rounded-3xl border px-6 text-sm font-semibold transition-colors',
          category.id === activeId
            ? 'border-primary bg-primary text-foreground-light'
            : 'border-border bg-transparent text-muted hover:border-foreground hover:text-foreground',
        ]"
        :aria-selected="category.id === activeId"
        @click="activeId = category.id"
      >
        {{ category.label }}
      </button>
    </div>

    <div v-if="activeCategory" :class="showTabs ? 'mt-10' : ''" role="tabpanel">
      <AnimatePresence mode="wait">
        <motion.ul
          v-if="activeCategory.items.length"
          :key="activeCategory.id"
          class="m-0 grid list-none gap-0 p-0"
          :initial="prefersReducedMotion ? false : { opacity: 0, y: 12 }"
          :animate="{ opacity: 1, y: 0 }"
          :exit="prefersReducedMotion ? undefined : { opacity: 0, y: -8 }"
          :transition="{ duration: 0.35, ease: EASE_EDITORIAL }"
        >
          <li
            v-for="item in activeCategory.items"
            :key="item.id"
            class="border-b border-border/80 py-7"
          >
            <div class="flex items-baseline justify-between gap-6">
              <h3 class="m-0 font-display text-xl font-bold tracking-[-0.02em] md:text-2xl">
                {{ item.name }}
              </h3>
              <span class="shrink-0 text-base font-medium text-muted">{{ priceLabel(item) }}</span>
            </div>
            <p v-if="item.description" class="mt-2 text-base leading-[1.65] text-muted">
              {{ item.description }}
            </p>
            <p
              v-if="item.placeholder"
              class="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted/70"
            >
              To confirm
            </p>
          </li>
        </motion.ul>
        <motion.p
          v-else
          :key="`${activeCategory.id}-empty`"
          class="text-muted"
          :initial="prefersReducedMotion ? false : { opacity: 0 }"
          :animate="{ opacity: 1 }"
        >
          Menu items for this category will appear here once confirmed.
        </motion.p>
      </AnimatePresence>
    </div>
  </div>
</template>
