<script setup lang="ts">
import { useRestaurant } from '../composables/useRestaurant'

const { restaurant } = useRestaurant()
</script>

<template>
  <div class="min-h-screen bg-surface">
    <!--
      Do not put overflow-x clip/hidden on a wrapper around page sections.
      It breaks position: sticky for hero/space scroll storytelling.
      Clip horizontal overflow on individual media sections instead.
    -->
    <SiteHeader
      :brand="restaurant.name"
      :logo="restaurant.logo"
      :nav="restaurant.navigation"
    />
    <main>
      <slot />
    </main>
    <SiteFooter :restaurant="restaurant" :nav="restaurant.navigation" />
  </div>
</template>
