<script setup lang="ts">
import type { EventItem } from "../../types/content";

const props = defineProps<{
  title: string;
  description: string;
  note?: string;
  items: EventItem[];
}>();

const { goToReservation } = useReservationPrefill();

const activeIndex = ref(0);

const active = computed(() => props.items[activeIndex.value] || props.items[0]);

function setActive(index: number) {
  if (index < 0 || index >= props.items.length) return;
  activeIndex.value = index;
}
</script>

<template>
  <section
    id="events"
    class="atmosphere-in bg-surface py-section"
    aria-label="Upcoming nights"
  >
    <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
      <MotionReveal class="max-w-[40rem]">
        <p
          class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted"
        >
          Nights
        </p>
        <span class="mark-rule" aria-hidden="true" />
        <h2
          class="mt-5 max-w-[14ch] font-display text-[clamp(2.75rem,7vw,5.25rem)] font-extrabold leading-[0.92] tracking-[-0.05em] text-balance text-foreground"
        >
          {{ title }}
        </h2>
        <p class="mt-5 text-base leading-[1.7] text-muted md:text-lg">
          {{ description }}
        </p>
        <p v-if="note" class="mt-3 text-sm leading-relaxed text-muted/80">
          {{ note }}
        </p>
      </MotionReveal>

      <div
        v-if="items.length && active"
        class="mt-12 grid items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-14"
      >
        <!-- Hero image — top on mobile, right on desktop -->
        <div class="order-1 relative lg:order-2 lg:col-span-7">
          <div
            class="atmosphere-frame relative aspect-[4/5] overflow-hidden rounded-3xl bg-border/40 sm:aspect-[5/4] lg:sticky lg:top-[calc(var(--spacing-header)+1.25rem)] lg:aspect-auto lg:min-h-[min(72vh,38rem)]"
          >
            <Transition
              mode="out-in"
              enter-active-class="transition duration-500 ease-out"
              enter-from-class="opacity-0 scale-[1.02]"
              enter-to-class="opacity-100 scale-100"
              leave-active-class="transition duration-300 ease-in"
              leave-from-class="opacity-100"
              leave-to-class="opacity-0"
            >
              <img
                :key="active.id"
                :src="active.image"
                :alt="active.imageAlt"
                class="absolute inset-0 h-full w-full object-cover"
                width="1200"
                height="1500"
                loading="eager"
                decoding="async"
              />
            </Transition>

            <div
              class="pointer-events-none absolute inset-x-0 bottom-0 z-[2] bg-gradient-to-t from-background/70 via-background/20 to-transparent p-6 pt-20 text-foreground-light"
            >
              <p
                class="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-foreground-light/60"
              >
                {{ active.dateLabel }}
                <span v-if="active.timeLabel"> · {{ active.timeLabel }}</span>
              </p>
              <p
                class="mt-2 font-display text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl"
              >
                {{ active.title }}
              </p>
            </div>
          </div>
        </div>

        <!-- Agenda -->
        <div class="order-2 lg:order-1 lg:col-span-5">
          <ul
            class="brass-divide-y m-0 list-none p-0"
            role="listbox"
            aria-label="Night agenda"
          >
            <li
              v-for="(item, index) in items"
              :key="item.id"
              class="border-0"
            >
              <button
                type="button"
                role="option"
                :aria-selected="index === activeIndex"
                class="grid w-full grid-cols-[6.5rem_1fr] gap-4 border-0 bg-transparent py-6 text-left transition-opacity sm:grid-cols-[7.5rem_1fr] sm:gap-6"
                :class="
                  index === activeIndex
                    ? 'opacity-100'
                    : 'opacity-45 hover:opacity-80'
                "
                @mouseenter="setActive(index)"
                @focus="setActive(index)"
                @click="setActive(index)"
              >
                <div class="min-w-0">
                  <p
                    class="font-display text-base font-bold tracking-[-0.03em] sm:text-lg"
                  >
                    {{ item.dateLabel }}
                  </p>
                  <p
                    v-if="item.timeLabel"
                    class="mt-1 text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted"
                  >
                    {{ item.timeLabel }}
                  </p>
                </div>
                <div class="min-w-0">
                  <h3
                    class="font-display text-[clamp(1.35rem,2.5vw,1.75rem)] font-extrabold tracking-[-0.035em]"
                  >
                    {{ item.title }}
                  </h3>
                  <p
                    class="mt-2 text-sm leading-relaxed text-muted sm:text-base"
                  >
                    {{ item.body }}
                  </p>
                </div>
              </button>
            </li>
          </ul>

          <button
            type="button"
            class="mt-8 inline-flex items-center gap-2 border-0 bg-transparent p-0 text-sm font-semibold tracking-[0.02em] text-foreground underline-offset-4 transition-colors hover:underline"
            @click="goToReservation({ occasion: active.occasion })"
          >
            {{ active.actionLabel }}
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <p v-else class="mt-10 text-muted">
        Upcoming nights will appear here when Route 22 publishes them.
      </p>
    </div>
  </section>
</template>
