<script setup lang="ts">
import type { MenuBoard } from '../../types/menu'
import MenuCategoryTabs from './MenuCategoryTabs.vue'

/**
 * Option D — photo theater + list drawer.
 * Food first on stage; full menu opens as a slide-over panel.
 */
const props = defineProps<{
  title: string
  description: string
  placeholderNote?: string
  boards: MenuBoard[]
  initialBoardId?: string
}>()

const route = useRoute()

function boardFromQuery(raw: unknown) {
  const id = typeof raw === 'string' ? raw : Array.isArray(raw) ? raw[0] : ''
  if (id && props.boards.some(b => b.id === id)) return id
  return props.initialBoardId || props.boards[0]?.id || ''
}

const boardId = ref(boardFromQuery(route.query.board))
const listOpen = ref(false)
const drawerRef = ref<HTMLElement | null>(null)
const openButtonRef = ref<HTMLButtonElement | null>(null)

const activeBoard = computed(
  () => props.boards.find(b => b.id === boardId.value) || props.boards[0],
)

const heroImage = computed(() => {
  const board = activeBoard.value
  return board?.images?.[0] || board?.signatures?.[0]
    ? {
        src: board.images?.[0]?.src || board.signatures![0]!.image,
        alt: board.images?.[0]?.alt || board.signatures![0]!.imageAlt,
      }
    : null
})

const filmstrip = computed(() => {
  const board = activeBoard.value
  if (!board) return []
  if (board.signatures?.length) return board.signatures
  return (board.images?.slice(1) || []).map((img, i) => ({
    id: `img-${i}`,
    name: '',
    description: undefined as string | undefined,
    image: img.src,
    imageAlt: img.alt,
  }))
})

const { lenis } = useSmoothScroll()

function openList() {
  listOpen.value = true
}

function closeList() {
  listOpen.value = false
  void nextTick(() => openButtonRef.value?.focus())
}

function onDrawerKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape') closeList()
}

watch(
  () => props.boards,
  (boards) => {
    if (!boards.find(b => b.id === boardId.value)) {
      boardId.value = boardFromQuery(route.query.board)
    }
  },
)

watch(
  () => route.query.board,
  (board) => {
    const next = boardFromQuery(board)
    if (next && next !== boardId.value) boardId.value = next
  },
)

watch(boardId, (id) => {
  listOpen.value = false
  if (!import.meta.client || !id) return
  const url = new URL(window.location.href)
  if (id === props.boards[0]?.id) url.searchParams.delete('board')
  else url.searchParams.set('board', id)
  const next = url.pathname + url.search + url.hash
  if (`${window.location.pathname}${window.location.search}${window.location.hash}` !== next) {
    history.replaceState(null, '', next)
  }
})

watch(listOpen, (open) => {
  if (!import.meta.client) return

  document.body.style.overflow = open ? 'hidden' : ''
  if (open) lenis?.stop()
  else lenis?.start()

  if (open) {
    void nextTick(() => {
      const closeBtn = drawerRef.value?.querySelector<HTMLElement>('[data-drawer-close]')
      closeBtn?.focus()
    })
  }
})

onUnmounted(() => {
  if (!import.meta.client) return
  document.body.style.overflow = ''
  lenis?.start()
})
</script>

<template>
  <section id="menus" class="bg-background pb-section pt-[calc(var(--spacing-header)+2rem)] text-foreground-light">
    <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
      <div class="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
        <div class="max-w-[36rem]">
          <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/45">
            {{ title }}
          </p>
          <p class="mt-4 text-base leading-[1.7] text-foreground-light/65 md:text-lg">
            {{ description }}
          </p>
          <p v-if="placeholderNote" class="mt-2 text-sm text-foreground-light/40">
            {{ placeholderNote }}
          </p>
        </div>

        <nav
          class="flex flex-wrap items-baseline gap-x-7 gap-y-2"
          aria-label="Menu boards"
        >
          <button
            v-for="board in boards"
            :key="board.id"
            type="button"
            :class="[
              'border-0 bg-transparent p-0 font-display text-xl font-bold tracking-[-0.03em] transition-colors md:text-2xl',
              board.id === boardId
                ? 'text-foreground-light underline decoration-foreground-light/35 underline-offset-8'
                : 'text-foreground-light/45 hover:text-foreground-light/80',
            ]"
            :aria-current="board.id === boardId ? 'true' : undefined"
            @click="boardId = board.id"
          >
            {{ board.label }}
          </button>
        </nav>
      </div>
    </div>

    <!-- Photo theater -->
    <div
      v-if="activeBoard"
      class="mx-auto mt-10 w-[min(100%-1.25rem,88rem)] md:mt-12 md:w-[min(100%-2.5rem,88rem)]"
    >
      <div class="relative min-h-[70svh] overflow-hidden rounded-3xl bg-border/30 md:min-h-[78svh]">
        <Transition
          mode="out-in"
          enter-active-class="transition duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]"
          enter-from-class="opacity-0 scale-[1.02]"
          leave-active-class="transition duration-350 ease-[cubic-bezier(0.32,0.72,0,1)]"
          leave-to-class="opacity-0"
        >
          <img
            v-if="heroImage"
            :key="boardId"
            :src="heroImage.src"
            :alt="heroImage.alt"
            class="absolute inset-0 h-full w-full object-cover"
            width="1800"
            height="1200"
            fetchpriority="high"
            decoding="async"
            referrerpolicy="no-referrer"
          >
        </Transition>

        <div
          class="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,12,11,.25)_0%,rgba(12,12,11,.15)_40%,rgba(12,12,11,.82)_100%)]"
          aria-hidden="true"
        />

        <div class="absolute inset-x-0 bottom-0 flex flex-col gap-5 p-6 md:flex-row md:items-end md:justify-between md:p-10">
          <div>
            <h1 class="font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.055em]">
              {{ activeBoard.label }}.
            </h1>
            <p
              v-if="activeBoard.description"
              class="mt-4 max-w-[32rem] text-base leading-[1.7] text-foreground-light/72 md:text-lg"
            >
              {{ activeBoard.description }}
            </p>
            <p
              v-if="activeBoard.note"
              class="mt-2 max-w-[32rem] text-sm text-foreground-light/45"
            >
              {{ activeBoard.note }}
            </p>
          </div>

          <button
            ref="openButtonRef"
            type="button"
            class="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-full border border-surface bg-surface px-7 text-[0.9375rem] font-semibold text-foreground transition hover:bg-surface-soft"
            :aria-expanded="listOpen"
            aria-controls="menu-list-drawer"
            @click="openList"
          >
            View full list
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <!-- Quiet filmstrip — not a second gallery -->
      <ul
        v-if="filmstrip.length"
        class="mt-5 flex list-none gap-3 overflow-x-auto p-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        aria-label="Signatures"
      >
        <li
          v-for="dish in filmstrip"
          :key="dish.id"
          class="w-[9.5rem] shrink-0 sm:w-[11rem]"
        >
          <div class="relative aspect-[4/5] overflow-hidden rounded-3xl bg-border/40">
            <img
              :src="dish.image"
              :alt="dish.imageAlt"
              class="absolute inset-0 h-full w-full object-cover"
              width="400"
              height="500"
              loading="lazy"
              decoding="async"
              referrerpolicy="no-referrer"
            >
          </div>
          <p
            v-if="dish.name"
            class="mt-2 truncate text-sm font-medium text-foreground-light/70"
          >
            {{ dish.name }}
          </p>
        </li>
      </ul>
    </div>

    <!-- List drawer -->
    <Teleport to="body">
      <Transition name="menu-drawer-fade">
        <div
          v-if="listOpen"
          class="fixed inset-0 z-[80] bg-background/55 backdrop-blur-[2px]"
          aria-hidden="true"
          @click="closeList"
        />
      </Transition>

      <Transition name="menu-drawer-panel">
        <aside
          v-if="listOpen && activeBoard"
          id="menu-list-drawer"
          ref="drawerRef"
          class="menu-drawer-panel fixed inset-x-0 bottom-0 z-[90] flex max-h-[88svh] flex-col rounded-t-3xl bg-surface text-foreground shadow-[0_-12px_40px_rgba(0,0,0,0.18)] md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[min(100%,28rem)] md:rounded-none md:rounded-l-3xl md:shadow-[-16px_0_48px_rgba(0,0,0,0.2)] lg:w-[32rem]"
          role="dialog"
          aria-modal="true"
          :aria-label="`${activeBoard.label} full list`"
          @keydown="onDrawerKeydown"
        >
          <div class="flex items-start justify-between gap-4 border-b border-border px-6 py-5 md:px-8 md:py-6">
            <div>
              <p class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">
                Full list
              </p>
              <h2 class="mt-2 font-display text-3xl font-extrabold tracking-[-0.04em] md:text-4xl">
                {{ activeBoard.label }}
              </h2>
            </div>
            <button
              type="button"
              data-drawer-close
              class="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border text-lg text-foreground transition hover:bg-surface-soft"
              aria-label="Close full list"
              @click="closeList"
            >
              ×
            </button>
          </div>

          <div class="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 md:px-8 md:py-8">
            <MenuCategoryTabs :categories="activeBoard.categories" />
          </div>
        </aside>
      </Transition>
    </Teleport>
  </section>
</template>
