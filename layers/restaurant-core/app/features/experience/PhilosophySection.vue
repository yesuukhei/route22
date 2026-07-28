<script setup lang="ts">
/**
 * Founder philosophy — editorial proof, not guest testimonial.
 * One idea: experience-first hospitality, with name origin as meaning.
 */
defineProps<{
  eyebrow: string;
  headline: string;
  quote: string;
  attribution: string;
  role: string;
  body: string;
  origins?: { label: string; body: string }[];
  facts?: { label: string }[];
}>();
</script>

<template>
  <section
    id="philosophy"
    class="atmosphere-in relative overflow-hidden bg-background text-foreground-light"
    aria-label="Our philosophy"
  >
    <BrandWatermark22
      class="absolute -right-6 top-1/2 z-0 -translate-y-1/2 opacity-90 md:-right-4 lg:right-[2%]"
      tone="dark"
      size="section"
    />

    <div
      class="relative z-[1] mx-auto w-[min(100%-2.5rem,56rem)] py-section text-center"
    >
      <p
        class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/55"
      >
        {{ eyebrow }}
      </p>
      <span
        class="mark-rule mark-rule-light mark-rule-center"
        aria-hidden="true"
      />

      <h2
        class="mt-6 font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.95] tracking-[-0.05em] text-balance"
      >
        {{ headline }}
      </h2>

      <blockquote class="m-0 mt-10 md:mt-12">
        <p
          class="font-display text-[clamp(1.5rem,3.6vw,2.35rem)] font-semibold leading-[1.25] tracking-[-0.03em] text-balance text-foreground-light/92"
        >
          “{{ quote }}”
        </p>
        <footer class="mt-8">
          <cite class="not-italic">
            <span class="block text-sm font-semibold tracking-[0.02em]">
              {{ attribution }}
            </span>
            <span class="mt-1 block text-sm text-foreground-light/55">
              {{ role }}
            </span>
          </cite>
        </footer>
      </blockquote>

      <p
        class="mx-auto mt-10 max-w-[36rem] text-base leading-[1.75] text-foreground-light/68 md:text-lg"
      >
        {{ body }}
      </p>

      <ul
        v-if="origins?.length"
        class="mx-auto mt-14 grid max-w-[40rem] list-none gap-8 p-0 sm:grid-cols-2 sm:gap-10"
        aria-label="Name origin"
      >
        <li v-for="item in origins" :key="item.label" class="text-center">
          <p
            class="font-display text-[clamp(2rem,4vw,2.75rem)] font-extrabold tracking-[-0.04em]"
          >
            {{ item.label }}
          </p>
          <RouteLine class="mx-auto mt-3" tone="dark" />
          <p class="mt-4 text-sm leading-relaxed text-foreground-light/60">
            {{ item.body }}
          </p>
        </li>
      </ul>

      <ul
        v-if="facts?.length"
        class="mt-14 flex list-none flex-wrap items-center justify-center gap-x-3 gap-y-2 p-0 sm:gap-x-0"
        aria-label="Brand facts"
      >
        <li
          v-for="(fact, index) in facts"
          :key="fact.label"
          class="flex items-center text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-foreground-light/50"
        >
          <span
            v-if="index > 0"
            class="mx-4 hidden h-3 w-px bg-foreground-light/20 sm:block"
            aria-hidden="true"
          />
          <span>{{ fact.label }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>
