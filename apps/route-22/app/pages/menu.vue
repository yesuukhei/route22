<script setup lang="ts">
import { cateringContent } from '../../content/catering'
import { menusContent } from '../../content/menus'

useSeoMeta({
  title: 'Menus | Route 22 — Brunch, Dinner & Drinks',
  description:
    'Brunch, à la carte, wine & cocktails, and lunch sets at Route 22 on Tourist Street, Ulaanbaatar.',
  ogTitle: 'Menus | Route 22',
  ogDescription:
    'Brunch, à la carte, wine & cocktails, and lunch at Route 22.',
})

definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div>
    <MenuBoard
      :title="menusContent.title"
      :description="menusContent.description"
      :placeholder-note="menusContent.placeholderNote"
      :boards="menusContent.boards"
    />
    <CateringInquiry v-bind="cateringContent" />
  </div>
</template>
