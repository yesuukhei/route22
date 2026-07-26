<script setup lang="ts">
defineProps<{
  eyebrow?: string
  title: string
  description?: string
  tone?: 'light' | 'dark'
  align?: 'left' | 'center'
}>()
</script>

<template>
  <header
    :class="[
      'max-w-[42rem]',
      align === 'center' && 'mx-auto text-center',
      tone === 'light' ? 'text-foreground-light' : 'text-foreground',
    ]"
  >
    <p
      v-if="eyebrow"
      :class="[
        'text-xs font-semibold uppercase tracking-[0.18em]',
        tone === 'light' ? 'text-foreground-light/55' : 'text-muted',
      ]"
    >
      {{ eyebrow }}
    </p>
    <h2 class="mt-4 font-display text-[clamp(2.8rem,6vw,4.75rem)] font-extrabold tracking-[-0.045em] text-balance">
      {{ title }}
    </h2>
    <p
      v-if="description"
      :class="[
        'mt-5 max-w-[34rem] text-xl leading-[1.65] text-balance',
        align === 'center' && 'mx-auto',
        tone === 'light' ? 'text-foreground-light/70' : 'text-muted',
      ]"
    >
      {{ description }}
    </p>
  </header>
</template>
