<script setup lang="ts">
/**
 * Soft brass radial that tracks the pointer inside its parent.
 * Fine pointer + no reduced-motion only; otherwise stays as a static glow.
 */
const el = ref<HTMLElement | null>(null)
const live = ref(false)

const spotX = ref(70)
const spotY = ref(18)

let targetX = 70
let targetY = 18
let currentX = 70
let currentY = 18
let raf = 0
let parent: HTMLElement | null = null

function tick() {
  currentX += (targetX - currentX) * 0.14
  currentY += (targetY - currentY) * 0.14
  spotX.value = currentX
  spotY.value = currentY

  if (Math.abs(targetX - currentX) > 0.04 || Math.abs(targetY - currentY) > 0.04) {
    raf = requestAnimationFrame(tick)
  } else {
    raf = 0
  }
}

function onPointerMove(event: PointerEvent) {
  if (!parent) return
  const rect = parent.getBoundingClientRect()
  if (rect.width < 1 || rect.height < 1) return

  targetX = ((event.clientX - rect.left) / rect.width) * 100
  targetY = ((event.clientY - rect.top) / rect.height) * 100

  if (!raf) raf = requestAnimationFrame(tick)
}

onMounted(() => {
  if (!import.meta.client || !el.value) return

  const fine = window.matchMedia('(pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduce) return

  parent = el.value.parentElement
  if (!parent) return

  live.value = true
  parent.addEventListener('pointermove', onPointerMove, { passive: true })
})

onUnmounted(() => {
  parent?.removeEventListener('pointermove', onPointerMove)
  parent = null
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <div
    ref="el"
    class="cursor-spotlight"
    :class="live && 'cursor-spotlight-live'"
    aria-hidden="true"
    :style="
      live
        ? {
            '--spot-x': `${spotX}%`,
            '--spot-y': `${spotY}%`,
          }
        : undefined
    "
  />
</template>
