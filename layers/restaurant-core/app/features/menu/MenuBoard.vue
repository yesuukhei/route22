<script setup lang="ts">
import type { MenuBoard } from '../../types/menu'
import MenuCategoryTabs from './MenuCategoryTabs.vue'

const props = defineProps<{
  title: string
  description: string
  placeholderNote?: string
  boards: MenuBoard[]
  initialBoardId?: string
}>()

const boardId = ref(props.initialBoardId || props.boards[0]?.id || '')
const showFullList = ref(false)

const activeBoard = computed(
  () => props.boards.find(b => b.id === boardId.value) || props.boards[0],
)

const heroImage = computed(() => activeBoard.value?.images?.[0])
const sideImages = computed(() => activeBoard.value?.images?.slice(1, 3) || [])

watch(
  () => props.boards,
  (boards) => {
    if (!boards.find(b => b.id === boardId.value)) {
      boardId.value = boards[0]?.id || ''
    }
  },
)

watch(boardId, (id) => {
  showFullList.value = false
  if (!import.meta.client || !id) return
  const url = new URL(window.location.href)
  if (id === props.boards[0]?.id) url.searchParams.delete('board')
  else url.searchParams.set('board', id)
  history.replaceState(null, '', url.pathname + url.search + url.hash)
})

onMounted(() => {
  if (!import.meta.client) return
  const q = new URLSearchParams(window.location.search).get('board')
  if (q && props.boards.some(b => b.id === q)) {
    boardId.value = q
  }
})
</script>

<template>
  <section id="menus" class="bg-surface py-section">
    <div class="mx-auto w-[min(100%-2.5rem,68rem)]">
      <MotionReveal>
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-muted">Menus</p>
        <h1 class="mt-4 max-w-[14ch] font-display text-[clamp(2.5rem,5vw,4.25rem)] font-extrabold tracking-[-0.045em]">
          {{ title }}
        </h1>
        <p class="mt-4 max-w-[34rem] text-base leading-[1.7] text-muted md:text-lg">
          {{ description }}
        </p>
        <p v-if="placeholderNote" class="mt-2 text-sm text-muted/75">
          {{ placeholderNote }}
        </p>
      </MotionReveal>

      <div
        v-if="boards.length"
        class="mt-12 flex flex-wrap gap-x-2 gap-y-3"
        role="tablist"
        aria-label="Menu boards"
      >
        <button
          v-for="board in boards"
          :key="board.id"
          type="button"
          role="tab"
          :class="[
            'min-h-11 rounded-3xl border px-5 text-sm font-semibold transition-colors',
            board.id === boardId
              ? 'border-primary bg-primary text-foreground-light'
              : 'border-border bg-transparent text-muted hover:border-foreground hover:text-foreground',
          ]"
          :aria-selected="board.id === boardId"
          @click="boardId = board.id"
        >
          {{ board.label }}
        </button>
      </div>

      <div v-if="activeBoard" class="mt-10">
        <p v-if="activeBoard.description" class="max-w-[36rem] text-lg leading-[1.65] text-foreground">
          {{ activeBoard.description }}
        </p>
        <p
          v-if="activeBoard.note"
          class="mt-2 max-w-[36rem] text-sm leading-relaxed text-muted"
        >
          {{ activeBoard.note }}
        </p>

        <!-- B1: Editorial gallery — one hero, two supporting -->
        <div
          v-if="heroImage"
          class="mt-10 grid gap-3 md:grid-cols-2 md:gap-4"
        >
          <figure class="relative m-0 aspect-[16/10] overflow-hidden rounded-3xl bg-border/40 md:col-span-2 md:aspect-[21/9]">
            <img
              :src="heroImage.src"
              :alt="heroImage.alt"
              class="absolute inset-0 h-full w-full object-cover"
              width="1600"
              height="900"
              fetchpriority="high"
              decoding="async"
              referrerpolicy="no-referrer"
            >
          </figure>
          <figure
            v-for="image in sideImages"
            :key="image.src"
            class="relative m-0 aspect-[4/3] overflow-hidden rounded-3xl bg-border/40"
          >
            <img
              :src="image.src"
              :alt="image.alt"
              class="absolute inset-0 h-full w-full object-cover"
              width="900"
              height="675"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
            >
          </figure>
        </div>

        <!-- B2: Signature dishes -->
        <div
          v-if="activeBoard.signatures?.length"
          class="mt-14"
        >
          <p class="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
            Signatures
          </p>
          <ul class="mt-6 m-0 grid list-none gap-8 p-0 md:grid-cols-3 md:gap-6">
            <li
              v-for="dish in activeBoard.signatures"
              :key="dish.id"
              class="min-w-0"
            >
              <div class="relative aspect-[4/5] overflow-hidden rounded-3xl bg-border/40">
                <img
                  :src="dish.image"
                  :alt="dish.imageAlt"
                  class="absolute inset-0 h-full w-full object-cover"
                  width="600"
                  height="750"
                  loading="lazy"
                  decoding="async"
                  referrerpolicy="no-referrer"
                >
              </div>
              <h3 class="mt-4 font-display text-xl font-bold tracking-[-0.03em] md:text-2xl">
                {{ dish.name }}
              </h3>
              <p v-if="dish.description" class="mt-2 text-sm leading-relaxed text-muted">
                {{ dish.description }}
              </p>
            </li>
          </ul>
        </div>

        <!-- B3: Full list is secondary -->
        <div class="mt-14 border-t border-border/80 pt-10">
          <button
            type="button"
            class="inline-flex items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold tracking-[0.02em] text-foreground underline-offset-4 hover:underline"
            :aria-expanded="showFullList"
            @click="showFullList = !showFullList"
          >
            {{ showFullList ? 'Hide full list' : 'View full list' }}
            <span aria-hidden="true">{{ showFullList ? '↑' : '↓' }}</span>
          </button>

          <div v-if="showFullList" class="mt-8 max-w-[42rem]">
            <MenuCategoryTabs :categories="activeBoard.categories" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
