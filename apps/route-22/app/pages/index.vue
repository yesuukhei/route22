<script setup lang="ts">
import { homeContent } from '../../content/home'
import { menusContent } from '../../content/menus'

const { restaurant } = useRestaurant()

definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div>
    <HeroFullBleed v-bind="homeContent.hero" />
    <StatementSection v-bind="homeContent.statement" />
    <StackedPaths v-bind="homeContent.paths" />
    <EventsSection v-bind="homeContent.events" />
    <MenuTeaser v-bind="menusContent.teaser" />
    <QuoteSection v-bind="homeContent.quote" />
    <ReservationSection v-bind="homeContent.reservation" />
    <LocationSection v-bind="homeContent.visit" :restaurant="restaurant" />
  </div>
</template>
