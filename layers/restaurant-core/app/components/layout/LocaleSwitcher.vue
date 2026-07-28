<script setup lang="ts">
const props = withDefaults(
  defineProps<{
    onDark?: boolean
    size?: 'sm' | 'md'
  }>(),
  {
    onDark: false,
    size: 'sm',
  },
)

const emit = defineEmits<{
  select: []
}>()

const { t, locale } = useI18n()
const switchLocalePath = useSwitchLocalePath()

const flags = {
  en: { src: '/i18n/us-round.png', labelKey: 'chrome.langEn' as const },
  mn: { src: '/i18n/mn-round.png', labelKey: 'chrome.langMn' as const },
} as const

/** Show the other locale — tap to switch. */
const nextLocale = computed(() => (locale.value === 'mn' ? 'en' : 'mn'))
const nextFlag = computed(() => flags[nextLocale.value])

const imgClass = computed(() =>
  props.size === 'md' ? 'size-8' : 'size-6',
)
</script>

<template>
  <NuxtLink
    :to="switchLocalePath(nextLocale)"
    class="inline-flex shrink-0 rounded-full no-underline transition-transform hover:scale-105 active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
    :class="onDark ? 'focus-visible:outline-foreground-light/50' : 'focus-visible:outline-foreground/40'"
    :aria-label="t('chrome.switchTo', { lang: t(nextFlag.labelKey) })"
    @click="emit('select')"
  >
    <img
      :src="nextFlag.src"
      :alt="t(nextFlag.labelKey)"
      width="32"
      height="32"
      class="rounded-full object-cover shadow-[0_0_0_1px_rgba(255,255,255,0.12)]"
      :class="imgClass"
      loading="lazy"
      decoding="async"
    >
  </NuxtLink>
</template>
