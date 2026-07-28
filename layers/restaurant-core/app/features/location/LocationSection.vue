<script setup lang="ts">
import type { RestaurantConfig } from "../../types/restaurant";
import { localizeHourLabel } from "../../utils/localize-hours";
import { toTelHref } from "../../utils/phone";

const props = defineProps<{
  title: string;
  description: string;
  restaurant: RestaurantConfig;
  image: string;
  imageAlt: string;
  video?: string;
  verificationNote?: string;
}>();

const { t } = useI18n();
const phoneHref = computed(() => toTelHref(props.restaurant.contact.phone));
const socialLinks = computed(() => props.restaurant.social || []);

/** First line of address for giant type. */
const streetLine = computed(() => {
  const parts = props.restaurant.contact.address.split(",");
  return parts[0]?.trim() || props.restaurant.contact.address;
});
</script>

<template>
  <!--
    Visit: address as display type — quiet luxury, not equal 2-col card layout.
  -->
  <section
    id="visit"
    class="atmosphere-in brick-grid bg-surface-soft py-section"
  >
    <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
      <!-- Address leads — no eyebrow theater -->
      <h2
        class="max-w-[12ch] font-display text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[0.9] tracking-[-0.055em]"
      >
        {{ streetLine }}
      </h2>
      <span class="mark-rule mark-rule-wide" aria-hidden="true" />

      <p
        class="mt-6 max-w-[32rem] text-base leading-[1.7] text-muted md:text-lg"
      >
        {{ description }}
      </p>
      <p
        v-if="verificationNote"
        class="mt-3 max-w-[28rem] text-xs leading-relaxed text-muted/65"
      >
        {{ verificationNote }}
      </p>

      <div class="mt-14 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <dl class="grid gap-8 lg:col-span-5">
          <div>
            <dt
              class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              {{ t("chrome.address") }}
            </dt>
            <dd class="mt-2 m-0 text-lg leading-[1.55]">
              {{ restaurant.contact.address }}
            </dd>
          </div>
          <div>
            <dt
              class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              {{ t("chrome.phone") }}
            </dt>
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
            <dt
              class="text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted"
            >
              {{ t("chrome.hours") }}
            </dt>
            <dd class="mt-2 m-0 text-lg">
              <ul class="m-0 grid list-none gap-2 p-0">
                <li v-for="item in restaurant.hours" :key="item.label">
                  <span class="font-semibold">{{
                    localizeHourLabel(item.label, t)
                  }}</span>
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
              {{ t("chrome.call", { phone: restaurant.contact.phone }) }}
            </UiButton>
            <UiButton
              v-if="restaurant.contact.mapUrl"
              variant="ghost"
              size="lg"
              :href="restaurant.contact.mapUrl"
            >
              {{ t("chrome.directions") }}
            </UiButton>
          </div>
          <SiteSocialLinks
            v-if="socialLinks.length"
            class="pt-2"
            tone="muted"
            :links="socialLinks"
          />
        </dl>

        <div class="lg:col-span-6 lg:col-start-7">
          <div
            class="atmosphere-frame relative aspect-[4/5] overflow-hidden rounded-3xl bg-border/40 md:aspect-[4/5]"
          >
            <MediaCover :src="image" :alt="imageAlt" :video="video" />
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
