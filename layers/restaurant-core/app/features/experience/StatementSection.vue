<script setup lang="ts">
import { SCRUB } from "../../utils/scroll-motion";

const props = defineProps<{
  title: string;
  body: string;
  image?: string;
  imageAlt?: string;
}>();

const { gsap } = useGsap();

const sectionRef = ref<HTMLElement | null>(null);
const mediaRef = ref<HTMLElement | null>(null);
const imageRef = ref<HTMLImageElement | null>(null);
const copyRef = ref<HTMLElement | null>(null);

let ctx: ReturnType<typeof gsap.context> | null = null;

onMounted(() => {
  const section = sectionRef.value;
  const media = mediaRef.value;
  const image = imageRef.value;
  const copy = copyRef.value;
  if (!section || !props.image) return;

  ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      if (image) {
        const isMobile = window.innerWidth < 768;
        const imageTravel = isMobile ? 5 : 8;

        gsap.set(image, {
          scale: isMobile ? 1.08 : 1.12,
          yPercent: -imageTravel * 0.7,
          force3D: true,
          transformOrigin: "50% 50%",
        });

        gsap.to(image, {
          yPercent: imageTravel,
          ease: "none",
          force3D: true,
          scrollTrigger: {
            trigger: media || section,
            start: "top bottom",
            end: "bottom top",
            scrub: SCRUB.drift,
          },
        });
      }

      if (copy) {
        gsap.fromTo(
          copy,
          { y: 28, autoAlpha: 0.85 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "none",
            force3D: true,
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
              end: "top 45%",
              scrub: SCRUB.drift,
            },
          },
        );
      }
    });
  }, section);
});

onUnmounted(() => {
  ctx?.revert();
  ctx = null;
});
</script>

<template>
  <!--
    Light editorial beat between dark hero and dark paths —
    breaks the full-bleed dark monotony.
  -->
  <section
    ref="sectionRef"
    class="relative overflow-hidden bg-surface"
    aria-label="About Route 22"
  >
    <BrandWatermark22
      class="absolute -left-4 top-1/2 z-0 -translate-y-1/2 md:-left-8 lg:left-[4%]"
      tone="light"
      size="section"
    />
    <div
      class="relative z-[1] mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-section md:grid-cols-12 md:gap-12 lg:gap-16"
    >
      <div ref="copyRef" class="will-change-transform md:col-span-5">
        <p class="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          On Tourist Street
        </p>
        <span class="mark-rule" aria-hidden="true" />
        <h2
          class="mt-4 max-w-[12ch] font-display text-[clamp(2.4rem,5vw,4rem)] font-extrabold leading-[0.98] tracking-[-0.045em] text-balance text-foreground"
        >
          {{ title }}
        </h2>
        <p
          class="mt-5 max-w-[30rem] text-lg leading-[1.7] text-muted md:text-xl"
        >
          {{ body }}
        </p>
      </div>

      <div
        v-if="image"
        ref="mediaRef"
        class="atmosphere-frame relative aspect-[4/5] overflow-hidden rounded-3xl bg-border/30 md:col-span-7 md:aspect-[5/4] md:min-h-[28rem]"
      >
        <img
          ref="imageRef"
          :src="image"
          :alt="imageAlt || ''"
          class="absolute inset-0 h-full w-full object-cover will-change-transform"
          width="1200"
          height="1500"
          loading="eager"
          decoding="async"
        />
      </div>

      <div v-else class="md:col-span-7" aria-hidden="true" />
    </div>
  </section>
</template>
