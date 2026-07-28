<script setup lang="ts">
/**
 * Full-bleed image or muted looping video.
 * Plays only while near the viewport (and when `active`).
 */
const props = withDefaults(
  defineProps<{
    src: string
    alt: string
    video?: string
    eager?: boolean
    /** When false, poster only — for inactive stacked cards. */
    active?: boolean
  }>(),
  {
    eager: false,
    active: true,
  },
)

const rootRef = ref<HTMLElement | null>(null)
const mediaRef = ref<HTMLImageElement | HTMLVideoElement | null>(null)
const inView = ref(props.eager)
let observer: IntersectionObserver | null = null

const showVideo = computed(() => Boolean(props.video && props.active && inView.value))

defineExpose({ mediaRef })

function syncPlayback() {
  const el = mediaRef.value
  if (!(el instanceof HTMLVideoElement)) return
  el.muted = true
  if (showVideo.value) void el.play().catch(() => {})
  else el.pause()
}

onMounted(() => {
  if (props.eager) inView.value = true

  observer = new IntersectionObserver(
    ([entry]) => {
      inView.value = Boolean(entry?.isIntersecting)
    },
    { root: null, rootMargin: '160px 0px', threshold: 0.05 },
  )
  if (rootRef.value) observer.observe(rootRef.value)
  void nextTick(syncPlayback)
})

watch(showVideo, () => {
  void nextTick(syncPlayback)
})

onUnmounted(() => {
  observer?.disconnect()
  observer = null
})
</script>

<template>
  <div ref="rootRef" class="absolute inset-0 overflow-hidden">
    <video
      v-if="showVideo"
      ref="mediaRef"
      class="absolute inset-0 h-full w-full object-cover"
      :poster="src"
      :aria-label="alt"
      muted
      loop
      playsinline
      webkit-playsinline
      preload="metadata"
      disablepictureinpicture
      autoplay
    >
      <source :src="video" type="video/mp4">
    </video>
    <img
      v-else
      ref="mediaRef"
      :src="src"
      :alt="alt"
      class="absolute inset-0 h-full w-full object-cover"
      width="1600"
      height="1200"
      :loading="eager ? 'eager' : 'lazy'"
      :fetchpriority="eager ? 'high' : undefined"
      decoding="async"
    >
  </div>
</template>
