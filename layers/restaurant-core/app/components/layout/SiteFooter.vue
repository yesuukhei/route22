<script setup lang="ts">
import type { NavItem, RestaurantConfig } from '../../types/restaurant'

defineProps<{
  restaurant: RestaurantConfig
  nav: NavItem[]
}>()
</script>

<template>
  <footer class="bg-background text-foreground-light">
    <div class="mx-auto grid w-[min(100%-2.5rem,72rem)] gap-14 py-20 md:grid-cols-[1.4fr_1fr_1fr]">
      <div>
        <p class="m-0 font-display text-4xl font-extrabold tracking-[-0.04em]">{{ restaurant.name }}</p>
        <p class="mt-4 max-w-[22rem] text-lg leading-[1.65] text-foreground-light/65">{{ restaurant.tagline }}</p>
      </div>

      <div>
        <p class="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground-light/45">Explore</p>
        <nav class="mt-4 grid gap-3" aria-label="Footer">
          <a
            v-for="item in nav"
            :key="item.href"
            :href="item.href"
            class="text-foreground-light/75 no-underline hover:text-foreground-light"
          >
            {{ item.label }}
          </a>
        </nav>
      </div>

      <div>
        <p class="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground-light/45">Visit</p>
        <ul class="mt-4 grid list-none gap-3 p-0 text-foreground-light/75">
          <li>{{ restaurant.contact.address }}</li>
          <li>
            <a :href="`tel:${restaurant.contact.phone}`" class="text-inherit no-underline hover:text-foreground-light">
              {{ restaurant.contact.phone }}
            </a>
          </li>
          <li>
            <a :href="`mailto:${restaurant.contact.email}`" class="text-inherit no-underline hover:text-foreground-light">
              {{ restaurant.contact.email }}
            </a>
          </li>
        </ul>
      </div>
    </div>

    <div class="mx-auto w-[min(100%-2rem,72rem)] border-t border-foreground-light/10 py-5">
      <p class="m-0 text-sm text-foreground-light/45">{{ restaurant.disclaimer }}</p>
    </div>
  </footer>
</template>
