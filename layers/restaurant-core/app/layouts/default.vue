<script setup lang="ts">
import { useRestaurant } from '../composables/useRestaurant'
import { useSiteNav } from '../composables/useSiteNav'
import { useRestaurantSeo } from '../utils/seo'

const route = useRoute()
const { restaurant } = useRestaurant()
const nav = useSiteNav()
const getRouteBaseName = useRouteBaseName()

useRestaurantSeo()

/** /menu opens as a dark room — match layout so transparent header isn’t cream. */
const darkShell = computed(() => getRouteBaseName(route) === 'menu')
</script>

<template>
  <div
    class="min-h-screen"
    :class="darkShell ? 'bg-background' : 'bg-surface'"
  >
    <!--
      Do not put overflow-x clip/hidden on a wrapper around page sections.
      It breaks position: sticky for hero/space scroll storytelling.
      Clip horizontal overflow on individual media sections instead.
    -->
    <SiteHeader
      :brand="restaurant.name"
      :logo="restaurant.logo"
      :nav="nav"
    />
    <main>
      <slot />
    </main>
    <SiteFooter :restaurant="restaurant" :nav="nav" />
  </div>
</template>
