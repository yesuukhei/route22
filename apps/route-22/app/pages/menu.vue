<script setup lang="ts">
import { cateringContent } from '../../content/catering'
import { menusContent } from '../../content/menus'

useSeoMeta({
  title: 'Menus | Route 22 Restaurant & Wine Lounge',
  description:
    'Dinner à la carte, brunch, and lunch at Route 22 on Tourist Street, Ulaanbaatar — guest-favorite plates and a 150+ wine list. Ask about catering.',
  ogTitle: 'Menus | Route 22',
  ogDescription:
    'Dinner, brunch, lunch, and catering inquiries at Route 22.',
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
