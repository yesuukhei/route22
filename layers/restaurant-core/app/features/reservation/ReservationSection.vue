<script setup lang="ts">
import type {
  Occasion,
  ReservationResult,
  SeatingPreference,
} from "../../types/reservation";
import { toTelHref } from "../../utils/phone";
import { formatReservationErrors, reservationSchema } from "./schemas";

defineProps<{
  title: string;
  description: string;
}>();

const { t } = useI18n();
const { restaurant } = useRestaurant();
const { prefill } = useReservationPrefill();

const phoneDisplay = computed(() => restaurant.value.contact.phone);
const phoneHref = computed(() => toTelHref(restaurant.value.contact.phone));

const step = ref(1);
const submitting = ref(false);
const result = ref<ReservationResult | null>(null);
const errors = ref<Record<string, string>>({});

const form = reactive({
  date: "",
  time: "19:00",
  guests: 2,
  seating: "no-preference" as SeatingPreference,
  occasion: "none" as Occasion,
  name: "",
  phone: "",
  email: "",
  notes: "",
  consent: false,
});

const timeOptions = [
  "17:30",
  "18:00",
  "18:30",
  "19:00",
  "19:30",
  "20:00",
  "20:30",
  "21:00",
  "21:30",
].map((value) => ({ label: value, value }));

const guestOptions = Array.from({ length: 12 }, (_, i) => ({
  label: String(i + 1),
  value: i + 1,
}));

const seatingOptions = computed(() => [
  {
    id: "terrace" as const,
    label: t("reservation.seatingTerrace"),
    hint: t("reservation.seatingTerraceHint"),
  },
  {
    id: "indoor" as const,
    label: t("reservation.seatingIndoor"),
    hint: t("reservation.seatingIndoorHint"),
  },
  {
    id: "no-preference" as const,
    label: t("reservation.seatingAny"),
    hint: t("reservation.seatingAnyHint"),
  },
]);

const activeSeatingHint = computed(
  () => seatingOptions.value.find((o) => o.id === form.seating)?.hint || "",
);

const occasionOptions = computed(() => [
  { label: t("reservation.occasionNone"), value: "none" },
  { label: t("reservation.occasionDate"), value: "date-night" },
  { label: t("reservation.occasionCelebration"), value: "celebration" },
  { label: t("reservation.occasionPrivate"), value: "private" },
  { label: t("reservation.occasionOther"), value: "other" },
]);

const minDate = computed(() => {
  const d = new Date();
  return d.toISOString().slice(0, 10);
});

watch(
  prefill,
  (value) => {
    if (value.seating) form.seating = value.seating;
    if (value.occasion) form.occasion = value.occasion;
    if (value.seating || value.occasion) step.value = Math.max(step.value, 2);
  },
  { immediate: true, deep: true },
);

function translateErrors(raw: Record<string, string>) {
  const out: Record<string, string> = {};
  for (const [key, message] of Object.entries(raw)) {
    out[key] = message.startsWith("reservation.errors.") ? t(message) : message;
  }
  return out;
}

function validateStep(current: number) {
  errors.value = {};
  if (current === 1) {
    const parsed = reservationSchema
      .pick({ date: true, time: true, guests: true })
      .safeParse(form);
    if (!parsed.success) {
      errors.value = translateErrors(formatReservationErrors(parsed.error));
      return false;
    }
  }
  if (current === 2) {
    const parsed = reservationSchema
      .pick({ seating: true, occasion: true })
      .safeParse(form);
    if (!parsed.success) {
      errors.value = translateErrors(formatReservationErrors(parsed.error));
      return false;
    }
  }
  return true;
}

function nextStep() {
  if (!validateStep(step.value)) return;
  step.value = Math.min(3, step.value + 1);
}

function prevStep() {
  errors.value = {};
  step.value = Math.max(1, step.value - 1);
}

async function submit() {
  result.value = null;
  const parsed = reservationSchema.safeParse({
    ...form,
    guests: Number(form.guests),
    consent: form.consent,
  });

  if (!parsed.success) {
    errors.value = translateErrors(formatReservationErrors(parsed.error));
    step.value = 3;
    return;
  }

  submitting.value = true;
  try {
    const response = await $fetch<ReservationResult>("/api/reservations", {
      method: "POST",
      body: parsed.data,
    });
    result.value = response;
    if (response.ok) {
      form.notes = "";
      form.consent = false;
      step.value = 1;
    } else if (response.errors) {
      errors.value = response.errors;
    }
  } catch {
    result.value = {
      ok: false,
      message: t("reservation.errorGeneric"),
    };
  } finally {
    submitting.value = false;
  }
}
</script>

<template>
  <section
    id="reservation"
    class="relative isolate overflow-hidden bg-background py-section"
  >
    <CursorSpotlight />
    <div
      class="relative z-[1] mx-auto grid w-[min(100%-2.5rem,72rem)] gap-14 lg:grid-cols-12 lg:items-start lg:gap-16"
    >
      <div class="lg:col-span-5">
        <p
          class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/45"
        >
          {{ t("reservation.eyebrow") }}
        </p>
        <span class="mark-rule mark-rule-light" aria-hidden="true" />
        <h2
          class="mt-5 max-w-[9ch] font-display text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-foreground-light text-balance"
        >
          {{ title }}
        </h2>
        <p
          class="mt-6 max-w-[26rem] text-base leading-[1.75] text-foreground-light/65 md:text-lg"
        >
          {{ description }}
        </p>
        <p
          class="mt-4 max-w-[26rem] text-sm leading-[1.65] text-foreground-light/40"
        >
          {{ t("reservation.requestOnly", { name: restaurant.name }) }}
        </p>

        <div v-if="phoneHref" class="mt-10">
          <UiButton variant="light" size="lg" :href="phoneHref">
            {{ t("chrome.call", { phone: phoneDisplay }) }}
          </UiButton>
          <p class="mt-3 m-0 text-sm text-foreground-light/40">
            {{ t("reservation.fastestSameDay") }}
          </p>
        </div>
      </div>

      <div
        class="relative overflow-hidden rounded-3xl bg-surface p-7 lg:col-span-7 lg:p-10"
      >
        <BrandWatermark22
          v-if="result?.ok"
          class="absolute -right-4 top-1/2 -translate-y-1/2"
          tone="light"
          size="panel"
        />

        <div v-if="result?.ok" class="relative z-[1]" role="status">
          <h3 class="m-0 font-display text-3xl font-bold tracking-[-0.03em]">
            {{ t("reservation.received") }}
          </h3>
          <p class="my-[0.85rem] mb-5 leading-[1.65] text-muted">
            {{ t("reservation.thanks", { name: restaurant.name }) }}
            <a
              v-if="phoneHref"
              :href="phoneHref"
              class="font-semibold text-foreground underline-offset-2 hover:underline"
              >{{ phoneDisplay }}</a
            ><template v-else>{{ phoneDisplay }}</template
            >.
          </p>
          <div class="flex flex-wrap gap-3">
            <UiButton v-if="phoneHref" variant="primary" :href="phoneHref">
              {{ t("reservation.callNow") }}
            </UiButton>
            <UiButton variant="ghost" @click="result = null">{{
              t("reservation.sendAnother")
            }}</UiButton>
          </div>
        </div>

        <form v-else class="relative z-[1]" @submit.prevent="submit">
          <div
            class="mb-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted"
            :aria-label="t('reservation.steps')"
          >
            <span :class="step === 1 ? 'text-foreground' : 'text-muted'">{{
              t("reservation.stepDetails")
            }}</span>
            <RouteLine :active="step >= 2" />
            <span :class="step === 2 ? 'text-foreground' : 'text-muted'">{{
              t("reservation.stepSeating")
            }}</span>
            <RouteLine :active="step >= 3" />
            <span :class="step === 3 ? 'text-foreground' : 'text-muted'">{{
              t("reservation.stepContact")
            }}</span>
          </div>

          <div v-if="step === 1" class="grid gap-4 lg:grid-cols-12">
            <UiDatePicker
              id="date"
              v-model="form.date"
              class="lg:col-span-7"
              :label="t('reservation.date')"
              required
              :min="minDate"
              :error="errors.date"
            />
            <div class="grid gap-4 content-start lg:col-span-5">
              <UiSelect
                id="time"
                v-model="form.time"
                :label="t('reservation.time')"
                required
                :options="timeOptions"
                :error="errors.time"
              />
              <UiSelect
                id="guests"
                v-model="form.guests"
                :label="t('reservation.guests')"
                required
                :options="guestOptions"
                :error="errors.guests"
              />
            </div>
            <p
              v-if="Number(form.guests) >= 6"
              class="m-0 lg:col-span-12 text-sm leading-relaxed text-muted"
            >
              {{ t("reservation.partyHint") }}
            </p>
          </div>

          <div v-else-if="step === 2" class="grid gap-6">
            <fieldset class="m-0 grid gap-3 border-0 p-0">
              <legend class="mb-1 text-sm font-semibold text-foreground">
                {{ t("reservation.seatingLegend") }}
              </legend>

              <div
                class="grid grid-cols-1 gap-2 sm:grid-cols-3"
                role="radiogroup"
                :aria-label="t('reservation.seatingLegend')"
              >
                <label
                  v-for="option in seatingOptions"
                  :key="option.id"
                  class="relative cursor-pointer"
                >
                  <input
                    v-model="form.seating"
                    class="peer sr-only"
                    type="radio"
                    name="seating"
                    :value="option.id"
                  />
                  <span
                    class="flex min-h-11 items-center justify-center rounded-full border border-border bg-surface-soft px-4 py-2.5 text-center text-sm font-semibold text-foreground transition-colors peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary peer-checked:border-primary peer-checked:bg-primary peer-checked:text-foreground-light"
                  >
                    {{ option.label }}
                  </span>
                </label>
              </div>

              <p
                v-if="activeSeatingHint"
                class="m-0 text-sm leading-relaxed text-muted"
              >
                {{ activeSeatingHint }}
              </p>
              <p
                v-if="errors.seating"
                class="m-0 text-xs text-error"
                role="alert"
              >
                {{ errors.seating }}
              </p>
            </fieldset>

            <UiSelect
              id="occasion"
              v-model="form.occasion"
              :label="t('reservation.occasion')"
              :options="occasionOptions"
              :error="errors.occasion"
            />
          </div>

          <div v-else class="grid gap-4">
            <UiInput
              id="name"
              v-model="form.name"
              :label="t('reservation.name')"
              required
              autocomplete="name"
              :error="errors.name"
            />
            <UiInput
              id="phone"
              v-model="form.phone"
              :label="t('reservation.phone')"
              type="tel"
              required
              autocomplete="tel"
              :error="errors.phone"
            />
            <UiInput
              id="email"
              v-model="form.email"
              :label="t('reservation.email')"
              type="email"
              autocomplete="email"
              :error="errors.email"
            />
            <UiTextarea
              id="notes"
              v-model="form.notes"
              :label="t('reservation.notes')"
              :placeholder="t('reservation.notesPlaceholder')"
              :error="errors.notes"
            />
            <label class="flex gap-3 text-sm leading-6 text-foreground">
              <input
                v-model="form.consent"
                class="mt-[0.2rem] size-[1.1rem]"
                type="checkbox"
              />
              <span>
                {{ t("reservation.consent") }}
              </span>
            </label>
            <p
              v-if="errors.consent"
              class="m-0 text-[0.8125rem] text-error"
              role="alert"
            >
              {{ errors.consent }}
            </p>
          </div>

          <p
            v-if="result && !result.ok"
            class="m-0 text-[0.8125rem] text-error"
            role="alert"
          >
            {{ result.message }}
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <UiButton
              v-if="step > 1"
              type="button"
              variant="ghost"
              :disabled="submitting"
              @click="prevStep"
            >
              {{ t("reservation.back") }}
            </UiButton>
            <UiButton
              v-if="step < 3"
              type="button"
              variant="primary"
              @click="nextStep"
            >
              {{ t("reservation.continue") }}
            </UiButton>
            <UiButton
              v-else
              type="submit"
              variant="primary"
              :disabled="submitting"
            >
              {{
                submitting ? t("reservation.sending") : t("reservation.submit")
              }}
            </UiButton>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>
