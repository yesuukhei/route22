<script setup lang="ts">
import { AnimatePresence, motion } from 'motion-v'
import type { GalleryImage } from '../../types/content'

const props = defineProps<{
  title: string
  description: string
  images: GalleryImage[]
}>()

const activeIndex = ref<number | null>(null)
const dialogRef = ref<HTMLElement | null>(null)

const activeImage = computed(() =>
  activeIndex.value == null ? null : props.images[activeIndex.value] || null,
)

function open(index: number) {
  activeIndex.value = index
}

function close() {
  activeIndex.value = null
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

watch(activeIndex, async (value) => {
  if (!import.meta.client) return
  document.body.style.overflow = value != null ? 'hidden' : ''
  if (value != null) {
    await nextTick()
    dialogRef.value?.focus()
  }
})

onMounted(() => window.addEventListener('keydown', onKeydown))
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  document.body.style.overflow = ''
})
</script>

<template>
  <section id="gallery" class="bg-surface-soft py-section">
    <div class="mx-auto w-[min(100%-2rem,72rem)]">
      <MotionReveal>
        <UiSectionHeading
          eyebrow="Atmosphere"
          :title="title"
          :description="description"
        />
      </MotionReveal>

      <ul class="mt-10 grid list-none gap-3 p-0 md:grid-cols-3">
        <li
          v-for="(image, index) in images"
          :key="image.id"
          :class="image.aspect === 'portrait' && '[&_.gallery-image]:aspect-[3/4]'"
        >
          <button type="button" class="block min-h-11 h-full w-full overflow-hidden border-0 bg-transparent p-0" :aria-label="`View ${image.alt}`" @click="open(index)">
            <img
              :src="image.src"
              :alt="image.alt"
              class="gallery-image aspect-[4/3] h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              width="900"
              height="675"
              loading="lazy"
              decoding="async"
            >
          </button>
        </li>
      </ul>
    </div>

    <AnimatePresence>
      <div
        v-if="activeImage"
        class="fixed inset-0 z-80 grid place-items-center p-4"
        role="dialog"
        aria-modal="true"
        aria-label="Image preview"
      >
        <motion.button
          type="button"
          class="absolute inset-0 border-0 bg-background/85"
          aria-label="Close image preview"
          :initial="{ opacity: 0 }"
          :animate="{ opacity: 1 }"
          :exit="{ opacity: 0 }"
          @click="close"
        />
        <motion.div
          ref="dialogRef"
          class="relative z-1 w-[min(100%,56rem)] outline-none"
          tabindex="-1"
          :initial="{ opacity: 0, y: 16, scale: 0.98 }"
          :animate="{ opacity: 1, y: 0, scale: 1 }"
          :exit="{ opacity: 0, y: 8, scale: 0.98 }"
          :transition="{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }"
        >
          <img
            :src="activeImage.src"
            :alt="activeImage.alt"
            class="max-h-[75vh] w-full bg-black object-contain"
            width="1600"
            height="1200"
            decoding="async"
          >
          <p class="mt-3 text-sm text-foreground-light">{{ activeImage.alt }}</p>
          <button type="button" class="mt-3 min-h-11 border-0 bg-transparent py-2 font-semibold text-foreground-light underline underline-offset-[0.2em]" @click="close">Close</button>
        </motion.div>
      </div>
    </AnimatePresence>
  </section>
</template>

