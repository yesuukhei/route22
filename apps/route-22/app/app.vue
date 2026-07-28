<script setup lang="ts">
/**
 * iOS-style sideways page slides (direction-aware).
 */
const { locale } = useI18n()

useHead({
  htmlAttrs: {
    lang: () => locale.value,
  },
})

const transitionName = ref<'slide-left' | 'slide-right'>('slide-left')

const router = useRouter()
router.beforeEach((to, from) => {
  if (to.path === from.path) return

  // Locale switches keep the same page — skip slide chrome.
  const toParts = to.path.split('/').filter(Boolean)
  const fromParts = from.path.split('/').filter(Boolean)
  const locales = new Set(['en', 'mn'])
  const toLocale = locales.has(toParts[0] || '') ? toParts[0] : 'en'
  const fromLocale = locales.has(fromParts[0] || '') ? fromParts[0] : 'en'
  if (toLocale !== fromLocale) return

  const toDepth = toParts.length
  const fromDepth = fromParts.length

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
