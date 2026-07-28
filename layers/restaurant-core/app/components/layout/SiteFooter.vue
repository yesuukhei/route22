<script setup lang="ts">
import type { NavItem, RestaurantConfig } from '../../types/restaurant'
import { localizeHourLabel } from '../../utils/localize-hours'
import { toTelHref } from '../../utils/phone'

const props = defineProps<{
  restaurant: RestaurantConfig
  nav: NavItem[]
}>()

const { t } = useI18n()
const phoneHref = computed(() => toTelHref(props.restaurant.contact.phone))
const tagline = computed(() => t('brand.tagline'))
const disclaimer = computed(() => t('brand.disclaimer'))
</script>

<template>
  <footer
    class="atmosphere-glow relative overflow-hidden bg-background text-foreground-light"
    itemscope
    itemtype="https://schema.org/Restaurant"
  >
    <BrandWatermark22
      class="absolute -right-6 bottom-0 z-0 translate-y-1/4 md:right-[8%]"
      tone="dark"
      size="footer"
    />
    <meta itemprop="name" :content="restaurant.name">
    <div class="relative z-[1] mx-auto grid w-[min(100%-2.5rem,72rem)] gap-14 py-20 md:grid-cols-2 lg:grid-cols-4">
      <div>
        <p class="m-0 font-display text-4xl font-extrabold tracking-[-0.04em]">
          {{ restaurant.name }}
        </p>
        <span class="mark-rule mark-rule-light" aria-hidden="true" />
        <p class="mt-4 max-w-[22rem] text-lg leading-[1.65] text-foreground-light/65">
          {{ tagline }}
        </p>
      </div>

      <div>
        <p class="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground-light/45">
          {{ t('chrome.explore') }}
        </p>
        <nav class="mt-4 grid gap-3" :aria-label="t('nav.footer')">
          <NuxtLink
            v-for="item in nav"
            :key="item.href"
            :to="item.href"
            class="text-foreground-light/75 no-underline hover:text-foreground-light"
          >
            {{ item.label }}
          </NuxtLink>
        </nav>
      </div>

      <div>
        <p class="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground-light/45">
          {{ t('chrome.visit') }}
        </p>
        <ul class="mt-4 grid list-none gap-3 p-0 text-foreground-light/75">
          <li itemprop="address" itemscope itemtype="https://schema.org/PostalAddress">
            <span itemprop="streetAddress">{{ restaurant.contact.address }}</span>
          </li>
          <li>
            <a
              v-if="phoneHref"
              :href="phoneHref"
              class="text-inherit no-underline hover:text-foreground-light"
              itemprop="telephone"
            >
              {{ restaurant.contact.phone }}
            </a>
            <span v-else itemprop="telephone">{{ restaurant.contact.phone }}</span>
          </li>
          <li>
            <a
              :href="`mailto:${restaurant.contact.email}`"
              class="text-inherit no-underline hover:text-foreground-light"
              itemprop="email"
            >
              {{ restaurant.contact.email }}
            </a>
          </li>
          <li v-if="restaurant.contact.mapUrl">
            <a
              :href="restaurant.contact.mapUrl"
              class="text-inherit underline underline-offset-4 hover:text-foreground-light"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ t('chrome.openMaps') }}
            </a>
          </li>
        </ul>
      </div>

      <div>
        <p class="text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground-light/45">
          {{ t('chrome.hours') }}
        </p>
        <ul class="mt-4 grid list-none gap-3 p-0 text-foreground-light/75">
          <li
            v-for="item in restaurant.hours"
            :key="item.label"
          >
            <span class="block text-foreground-light/90">{{ localizeHourLabel(item.label, t) }}</span>
            <span class="text-foreground-light/60">{{ item.value }}</span>
            <span
              v-if="item.placeholder"
              class="mt-0.5 block text-xs text-foreground-light/40"
            >
              {{ t('chrome.confirmVisit') }}
            </span>
          </li>
        </ul>

        <template v-if="restaurant.social.length">
          <p class="mt-8 text-[0.6875rem] font-semibold uppercase tracking-[0.16em] text-foreground-light/45">
            {{ t('chrome.follow') }}
          </p>
          <SiteSocialLinks
            class="mt-3"
            tone="light"
            schema-same-as
            :links="restaurant.social"
          />
        </template>
      </div>
    </div>

    <div class="relative z-[1] mx-auto w-[min(100%-2rem,72rem)] border-t border-[color:var(--brass-on-dark)] py-5">
      <p class="m-0 text-sm text-foreground-light/45">
        {{ disclaimer }}
      </p>
    </div>
  </footer>
</template>
