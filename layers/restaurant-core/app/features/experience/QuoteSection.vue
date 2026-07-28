<script setup lang="ts">
/**
 * Guest voice + full-bleed ambiance bento.
 * Images edge-to-edge; quote stays readable in a narrow column.
 */
defineProps<{
  quote: string;
  attribution: string;
  context?: string;
  eyebrow?: string;
  /** Short editorial line under the eyebrow, e.g. "Brick · loft light · flowers" */
  caption?: string;
  images?: { id: string; src: string; alt: string; video?: string }[];
}>();

/** Asymmetric bento: first cell is the large anchor. */
function cellClass(index: number) {
  if (index === 0) {
    // Desktop height comes from explicit grid rows — MediaCover is absolute.
    return "col-span-2 aspect-[16/10] md:row-span-2 md:aspect-auto md:h-full md:min-h-0";
  }
  return "aspect-[4/5] md:aspect-auto md:h-full md:min-h-0";
}
</script>

<template>
  <section
    id="quote"
    class="atmosphere-in overflow-hidden bg-surface py-section"
    aria-label="Atmosphere and guest note"
  >
    <template v-if="images?.length">
      <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
        <p
          class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted"
        >
          {{ eyebrow || "The room" }}
        </p>
        <span class="mark-rule" aria-hidden="true" />
        <p
          v-if="caption"
          class="mt-3 max-w-[36rem] text-sm leading-relaxed text-muted/85 md:text-base"
        >
          {{ caption }}
        </p>
      </div>

      <ul
        class="mt-6 grid w-full list-none grid-cols-2 gap-[2px] p-0 md:grid-cols-4 md:grid-rows-[repeat(2,minmax(12rem,26vh))]"
        aria-label="Restaurant atmosphere"
      >
        <li
          v-for="(image, index) in images"
          :key="image.id"
          class="relative overflow-hidden border border-border"
          :class="cellClass(index)"
        >
          <MediaCover :src="image.src" :alt="image.alt" :video="image.video" />
        </li>
      </ul>
    </template>

    <div
      class="mx-auto w-[min(100%-2.5rem,56rem)] text-center"
      :class="images?.length ? 'mt-14 md:mt-16' : ''"
    >
      <p
        class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted"
      >
        From the table
      </p>
      <span
        class="mark-rule mark-rule-wide mark-rule-center"
        aria-hidden="true"
      />

      <blockquote class="m-0 mt-8 md:mt-10">
        <p
          class="font-display text-[clamp(1.85rem,4.5vw,3.25rem)] font-bold leading-[1.15] tracking-[-0.04em] text-balance text-foreground"
        >
          “{{ quote }}”
        </p>
        <footer class="mt-10">
          <cite class="not-italic">
            <span
              class="block text-sm font-semibold tracking-[0.02em] text-foreground"
            >
              {{ attribution }}
            </span>
            <span v-if="context" class="mt-1 block text-sm text-muted">
              {{ context }}
            </span>
          </cite>
        </footer>
      </blockquote>
    </div>
  </section>
</template>
