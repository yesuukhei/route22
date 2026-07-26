<script setup lang="ts">
/**
 * iOS-style sideways page slides (direction-aware).
 */
const transitionName = ref<'slide-left' | 'slide-right'>('slide-left')

const router = useRouter()
router.beforeEach((to, from) => {
  if (to.path === from.path) return

  const toDepth = to.path.split('/').filter(Boolean).length
  const fromDepth = from.path.split('/').filter(Boolean).length

  // Deeper / forward → new page from the right. Back → from the left.
  transitionName.value = toDepth >= fromDepth ? 'slide-left' : 'slide-right'
})

function afterPageEnter() {
  if (!import.meta.client) return

  const { scrollTo } = useSmoothScroll()
  const route = useRoute()

  if (route.hash) {
    scrollTo(route.hash, { offset: -72 })
  } else {
    scrollTo(0, { immediate: true })
  }

  void nextTick(() => {
    try {
      const { ScrollTrigger } = useGsap()
      ScrollTrigger.refresh()
    } catch {
      /* GSAP optional during early boot */
    }
  })
}
</script>

<template>
  <NuxtLayout>
    <NuxtPage
      :transition="{
        name: transitionName,
        mode: 'out-in',
        onAfterEnter: afterPageEnter,
      }"
    />
  </NuxtLayout>
</template>
