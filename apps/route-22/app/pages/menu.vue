<script setup lang="ts">
import { cateringContent } from '../../content/catering'
import { menusContent } from '../../content/menus'

useSeoMeta({
  title: 'Menus | Route 22 Restaurant & Wine Lounge',
  description:
    'Dinner à la carte and weekend brunch at Route 22 on Tourist Street, Ulaanbaatar. Ask about catering for gatherings.',
  ogTitle: 'Menus | Route 22',
  ogDescription:
    'Dinner à la carte, brunch, and catering inquiries at Route 22.',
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
