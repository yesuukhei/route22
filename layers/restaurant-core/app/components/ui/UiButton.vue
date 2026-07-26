<script setup lang="ts">
withDefaults(defineProps<{
  variant?: 'primary' | 'secondary' | 'ghost' | 'light'
  size?: 'sm' | 'md' | 'lg'
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  block?: boolean
  href?: string
}>(), {
  variant: 'primary',
  size: 'md',
  type: 'button',
  disabled: false,
  block: false,
})
</script>

<template>
  <NuxtLink
    v-if="href"
    :to="href"
    :class="[
      'inline-flex items-center justify-center gap-2 rounded-full border font-sans font-semibold tracking-[0.01em] no-underline transition duration-200',
      size === 'sm' && 'min-h-10 px-4 text-sm',
      size === 'md' && 'min-h-12 px-7 py-3.5 text-[0.9375rem]',
      size === 'lg' && 'min-h-14 px-9 text-base',
      variant === 'primary' && 'border-primary bg-primary text-foreground-light hover:bg-primary/90',
      variant === 'secondary' && 'border-foreground-light/45 bg-transparent text-foreground-light hover:border-foreground-light hover:bg-foreground-light/8',
      variant === 'ghost' && 'border-border bg-transparent text-foreground hover:border-foreground hover:bg-foreground/3',
      variant === 'light' && 'border-surface bg-surface text-foreground hover:bg-surface-soft',
      block && 'w-full',
      disabled && 'pointer-events-none cursor-not-allowed opacity-55',
    ]"
  >
    <slot />
  </NuxtLink>
  <button
    v-else
    :type="type"
    :class="[
      'inline-flex items-center justify-center gap-2 rounded-full border font-sans font-semibold tracking-[0.01em] transition duration-200 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-55',
      size === 'sm' && 'min-h-10 px-4 text-sm',
      size === 'md' && 'min-h-12 px-7 py-3.5 text-[0.9375rem]',
      size === 'lg' && 'min-h-14 px-9 text-base',
      variant === 'primary' && 'border-primary bg-primary text-foreground-light hover:bg-primary/90',
      variant === 'secondary' && 'border-foreground-light/45 bg-transparent text-foreground-light hover:border-foreground-light hover:bg-foreground-light/8',
      variant === 'ghost' && 'border-border bg-transparent text-foreground hover:border-foreground hover:bg-foreground/3',
      variant === 'light' && 'border-surface bg-surface text-foreground hover:bg-surface-soft',
      block && 'w-full',
    ]"
    :disabled="disabled"
  >
    <slot />
  </button>
</template>
