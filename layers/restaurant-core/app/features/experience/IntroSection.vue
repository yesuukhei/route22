<script setup lang="ts">
import type { IntroAttribute } from '../../types/content'

defineProps<{
  title: string
  body: string
  attributes: IntroAttribute[]
}>()
</script>

<template>
  <section id="experience-intro" class="bg-surface py-section">
    <div class="mx-auto grid w-[min(100%-2rem,72rem)] gap-12 md:grid-cols-[1.1fr_.9fr] md:items-start md:gap-16">
      <MotionReveal class="max-w-[34rem] border-l-2 border-secondary pl-5">
        <UiSectionHeading :title="title" />
        <p class="mt-5 text-[1.125rem] leading-[1.65]">{{ body }}</p>
      </MotionReveal>

      <MotionStagger class="grid gap-6">
        <MotionItem
          v-for="item in attributes"
          :key="item.id"
          as="article"
          class="border-t border-border pt-5"
        >
          <h3 class="m-0 font-display text-2xl text-foreground">{{ item.label }}</h3>
          <p class="mt-2 leading-[1.65]">{{ item.description }}</p>
        </MotionItem>
      </MotionStagger>
    </div>
  </section>
</template>

