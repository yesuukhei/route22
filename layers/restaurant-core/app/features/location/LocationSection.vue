<script setup lang="ts">
import type { RestaurantConfig } from '../../types/restaurant'
import { toTelHref } from '../../utils/phone'

const props = defineProps<{
  title: string
  description: string
  restaurant: RestaurantConfig
  image: string
  imageAlt: string
  verificationNote: string
}>()

const phoneHref = computed(() => toTelHref(props.restaurant.contact.phone))
const facebook = computed(() =>
  props.restaurant.social.find((item) => item.label.toLowerCase() === 'facebook'),
)

/** First line of address for giant type. */
const streetLine = computed(() => {
  const parts = props.restaurant.contact.address.split(',')
  return parts[0]?.trim() || props.restaurant.contact.address
})
</script>

<template>
  <!--
    Visit: address as display type — quiet luxury, not equal 2-col card layout.
  -->
  <section id="visit" class="bg-surface-soft py-section">
    <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
      <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted">
        Visit
      </p>

      <h2 class="mt-6 max-w-[12ch] font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.055em]">
        {{ streetLine }}
      </h2>

      <p class="mt-6 max-w-[32rem] text-base leading-[1.7] text-muted md:text-lg">
        {{ description }}
      </p>
      <p class="mt-3 max-w-[28rem] text-xs leading-relaxed text-muted/65">{{ verificationNote }}</p>

      <div class="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <dl class="grid gap-8 lg:col-span-5">
          <div>
            <dt class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">Address</dt>
            <dd class="mt-2 m-0 text-lg leading-[1.55]">{{ restaurant.contact.address }}</dd>
          </div>
          <div>
            <dt class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">Phone</dt>
            <dd class="mt-2 m-0 text-lg">
              <a
                v-if="phoneHref"
                :href="phoneHref"
                class="text-foreground no-underline underline-offset-2 hover:underline"
              >
                {{ restaurant.contact.phone }}
              </a>
              <span v-else>{{ restaurant.contact.phone }}</span>
            </dd>
          </div>
          <div>
            <dt class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted">Hours</dt>
            <dd class="mt-2 m-0 text-lg">
              <ul class="m-0 grid list-none gap-2 p-0">
                <li v-for="item in restaurant.hours" :key="item.label">
                  <span class="font-semibold">{{ item.label }}</span>
                  <span class="text-muted"> — {{ item.value }}</span>
                </li>
              </ul>
            </dd>
          </div>
          <div class="flex flex-wrap gap-3 pt-2">
            <UiButton
              v-if="phoneHref"
              variant="primary"
              size="lg"
              :href="phoneHref"
            >
              Call {{ restaurant.contact.phone }}
            </UiButton>
            <UiButton
              v-if="restaurant.contact.mapUrl"
              variant="ghost"
              size="lg"
              :href="restaurant.contact.mapUrl"
            >
              Directions
            </UiButton>
          </div>
          <div v-if="facebook" class="pt-2">
            <a
              :href="facebook.href"
              class="text-sm font-medium text-muted no-underline underline-offset-4 hover:text-foreground hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Facebook
            </a>
          </div>
        </dl>

        <div class="lg:col-span-6 lg:col-start-7">
          <div class="relative aspect-[4/5] overflow-hidden rounded-3xl bg-border/40 md:aspect-[5/4]">
            <img
              :src="image"
              :alt="imageAlt"
              class="absolute inset-0 h-full w-full object-cover"
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
            >
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
