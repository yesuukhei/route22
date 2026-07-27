<script setup lang="ts">
import { toTelHref } from "../../utils/phone";

const props = defineProps<{
  title: string;
  description: string;
  body: string;
  primaryLabel: string;
  secondaryLabel?: string;
  formTitle: string;
  images?: { src: string; alt: string; label?: string }[];
}>();

const { restaurant } = useRestaurant();
const { scrollTo } = useSmoothScroll();

const phoneDisplay = computed(() => restaurant.value.contact.phone);
const phoneHref = computed(() => toTelHref(restaurant.value.contact.phone));
const callLabel = computed(() =>
  phoneDisplay.value
    ? `${props.primaryLabel} ${phoneDisplay.value}`
    : props.primaryLabel,
);

const submitting = ref(false);
const sent = ref(false);
const errors = ref<Record<string, string>>({});

const form = reactive({
  name: "",
  phone: "",
  email: "",
  date: "",
  guests: "",
  notes: "",
});

const minDate = computed(() => new Date().toISOString().slice(0, 10));

function goToForm() {
  scrollTo("#catering-form", { offset: -88 });
}

function validate() {
  errors.value = {};
  if (!form.name.trim()) errors.value.name = "Name is required";
  if (!form.phone.trim()) errors.value.phone = "Phone is required";
  if (!form.date) errors.value.date = "Event date is required";
  if (!form.guests.trim()) errors.value.guests = "Headcount helps us plan";
  return Object.keys(errors.value).length === 0;
}

async function submit() {
  if (!validate()) return;
  submitting.value = true;
  try {
    // Demo: no catering API yet — confirm offline.
    await new Promise((r) => setTimeout(r, 400));
    sent.value = true;
  } finally {
    submitting.value = false;
  }
}

function reset() {
  sent.value = false;
  form.name = "";
  form.phone = "";
  form.email = "";
  form.date = "";
  form.guests = "";
  form.notes = "";
  errors.value = {};
}
</script>

<template>
  <section
    id="catering"
    class="bg-surface-soft py-section"
    aria-label="Catering"
  >
    <div class="mx-auto w-[min(100%-2.5rem,72rem)]">
      <div
        class="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
      >
        <MotionReveal class="max-w-[36rem]">
          <p
            class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-muted"
          >
            Catering
          </p>
          <h2
            class="mt-5 max-w-[14ch] font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[0.94] tracking-[-0.05em] text-balance"
          >
            {{ title }}
          </h2>
          <p class="mt-5 text-base leading-[1.7] text-muted md:text-lg">
            {{ description }}
          </p>
          <p class="mt-3 text-sm leading-[1.65] text-muted/80 md:text-base">
            {{ body }}
          </p>
        </MotionReveal>

        <!-- Dual path: call first, form second -->
        <div class="flex shrink-0 flex-col gap-3 sm:flex-row sm:items-center">
          <UiButton
            v-if="phoneHref"
            variant="primary"
            size="lg"
            :href="phoneHref"
          >
            {{ callLabel }}
          </UiButton>
          <UiButton variant="ghost" size="lg" type="button" @click="goToForm">
            {{ secondaryLabel || "Send inquiry" }}
          </UiButton>
        </div>
      </div>
    </div>

    <!-- Full-bleed horizontal snap strip -->
    <div
      v-if="images?.length"
      class="mt-12 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      tabindex="0"
      role="region"
      aria-label="Catering photos — scroll sideways"
    >
      <ul
        class="mx-auto flex w-max list-none gap-4 px-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] pb-2 pe-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] ps-[max(1.25rem,calc((100vw-72rem)/2+1.25rem))] snap-x snap-mandatory"
      >
        <li
          v-for="(image, index) in images"
          :key="image.src"
          class="w-[min(78vw,22rem)] shrink-0 snap-center sm:w-[min(42vw,26rem)] sm:snap-start"
        >
          <figure
            class="group relative m-0 overflow-hidden rounded-3xl bg-border/40"
          >
            <div class="relative aspect-[3/4]">
              <img
                :src="image.src"
                :alt="image.alt"
                class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                width="900"
                height="1200"
                loading="lazy"
                decoding="async"
                referrerpolicy="no-referrer"
                draggable="false"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-background/75 via-background/10 to-transparent"
                aria-hidden="true"
              />
              <figcaption class="absolute inset-x-0 bottom-0 p-5">
                <p
                  class="text-[0.65rem] font-semibold uppercase tracking-[0.18em] text-foreground-light/55"
                >
                  0{{ index + 1 }}
                </p>
                <p
                  class="mt-1 font-display text-xl font-bold tracking-[-0.03em] text-foreground-light sm:text-2xl"
                >
                  {{ image.label || image.alt }}
                </p>
              </figcaption>
            </div>
          </figure>
        </li>
      </ul>
    </div>

    <p
      v-if="images && images.length > 1"
      class="mx-auto mt-5 w-[min(100%-2.5rem,72rem)] text-xs text-muted/80 md:hidden"
    >
      Swipe for more photos
    </p>

    <!-- Inquiry form -->
    <div
      id="catering-form"
      class="mx-auto mt-14 w-[min(100%-2.5rem,40rem)] scroll-mt-[calc(var(--spacing-header)+1rem)] lg:mt-16"
    >
      <div class="rounded-3xl border border-border/80 bg-surface p-7 lg:p-10">
        <div v-if="sent" role="status">
          <h3 class="m-0 font-display text-2xl font-bold tracking-[-0.03em]">
            Inquiry noted
          </h3>
          <p class="mt-3 leading-[1.65] text-muted">
            Thanks — this is a demo capture. For a faster reply, call Route 22
            directly.
          </p>
          <div class="mt-6 flex flex-wrap gap-3">
            <UiButton
              v-if="phoneHref"
              variant="primary"
              size="lg"
              :href="phoneHref"
            >
              {{ callLabel }}
            </UiButton>
            <UiButton variant="ghost" @click="reset">
              Send another inquiry
            </UiButton>
          </div>
        </div>

        <form v-else class="grid gap-4" @submit.prevent="submit">
          <h3 class="m-0 font-display text-xl font-bold tracking-[-0.02em]">
            {{ formTitle }}
          </h3>

          <UiInput
            id="catering-name"
            v-model="form.name"
            label="Name"
            required
            :error="errors.name"
          />
          <div class="grid gap-4 sm:grid-cols-2">
            <UiInput
              id="catering-phone"
              v-model="form.phone"
              label="Phone"
              type="tel"
              required
              :error="errors.phone"
            />
            <UiInput
              id="catering-email"
              v-model="form.email"
              label="Email"
              type="email"
            />
          </div>
          <div class="grid gap-4 sm:grid-cols-2">
            <UiInput
              id="catering-date"
              v-model="form.date"
              label="Event date"
              type="date"
              required
              :min="minDate"
              :error="errors.date"
            />
            <UiInput
              id="catering-guests"
              v-model="form.guests"
              label="Headcount"
              required
              placeholder="e.g. 24"
              :error="errors.guests"
            />
          </div>
          <UiTextarea
            id="catering-notes"
            v-model="form.notes"
            label="Notes"
            placeholder="Occasion, dietary needs, indoor / terrace…"
          />

          <UiButton
            type="submit"
            variant="primary"
            size="lg"
            :disabled="submitting"
            block
          >
            {{ submitting ? "Sending…" : "Send inquiry" }}
          </UiButton>
        </form>
      </div>
    </div>
  </section>
</template>
