<script setup lang="ts">
import type { Occasion, ReservationResult, SeatingPreference } from '../../types/reservation'
import { toTelHref } from '../../utils/phone'
import { formatReservationErrors, reservationSchema } from './schemas'

defineProps<{
  title: string
  description: string
}>()

const { restaurant } = useRestaurant()
const { prefill } = useReservationPrefill()

const phoneDisplay = computed(() => restaurant.value.contact.phone)
const phoneHref = computed(() => toTelHref(restaurant.value.contact.phone))

const step = ref(1)
const submitting = ref(false)
const result = ref<ReservationResult | null>(null)
const errors = ref<Record<string, string>>({})

const form = reactive({
  date: '',
  time: '19:00',
  guests: 2,
  seating: 'no-preference' as SeatingPreference,
  occasion: 'none' as Occasion,
  name: '',
  phone: '',
  email: '',
  notes: '',
  consent: false,
})

const timeOptions = [
  '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30',
].map(value => ({ label: value, value }))

const guestOptions = Array.from({ length: 12 }, (_, i) => ({
  label: String(i + 1),
  value: i + 1,
}))

const seatingOptions: { id: SeatingPreference, label: string, hint: string }[] = [
  { id: 'terrace', label: 'Terrace', hint: 'Open-air evenings' },
  { id: 'indoor', label: 'Indoor', hint: 'Warm dining room' },
  { id: 'no-preference', label: 'No preference', hint: 'We’ll suggest the best fit' },
]

const occasionOptions = [
  { label: 'No special occasion', value: 'none' },
  { label: 'Date night', value: 'date-night' },
  { label: 'Celebration', value: 'celebration' },
  { label: 'Private gathering', value: 'private' },
  { label: 'Other', value: 'other' },
]

const minDate = computed(() => {
  const d = new Date()
  return d.toISOString().slice(0, 10)
})

watch(
  prefill,
  (value) => {
    if (value.seating) form.seating = value.seating
    if (value.occasion) form.occasion = value.occasion
    if (value.seating || value.occasion) step.value = Math.max(step.value, 2)
  },
  { immediate: true, deep: true },
)

function validateStep(current: number) {
  errors.value = {}
  if (current === 1) {
    const parsed = reservationSchema.pick({ date: true, time: true, guests: true }).safeParse(form)
    if (!parsed.success) {
      errors.value = formatReservationErrors(parsed.error)
      return false
    }
  }
  if (current === 2) {
    const parsed = reservationSchema.pick({ seating: true, occasion: true }).safeParse(form)
    if (!parsed.success) {
      errors.value = formatReservationErrors(parsed.error)
      return false
    }
  }
  return true
}

function nextStep() {
  if (!validateStep(step.value)) return
  step.value = Math.min(3, step.value + 1)
}

function prevStep() {
  errors.value = {}
  step.value = Math.max(1, step.value - 1)
}

async function submit() {
  result.value = null
  const parsed = reservationSchema.safeParse({
    ...form,
    guests: Number(form.guests),
    consent: form.consent,
  })

  if (!parsed.success) {
    errors.value = formatReservationErrors(parsed.error)
    step.value = 3
    return
  }

  submitting.value = true
  try {
    const response = await $fetch<ReservationResult>('/api/reservations', {
      method: 'POST',
      body: parsed.data,
    })
    result.value = response
    if (response.ok) {
      form.notes = ''
      form.consent = false
      step.value = 1
    }
    else if (response.errors) {
      errors.value = response.errors
    }
  }
  catch {
    result.value = {
      ok: false,
      message: 'Something went wrong sending your request. Please call us or try again.',
    }
  }
  finally {
    submitting.value = false
  }
}
</script>

<template>
  <section id="reservation" class="bg-background py-section">
    <div class="mx-auto grid w-[min(100%-2.5rem,72rem)] gap-14 lg:grid-cols-12 lg:items-start lg:gap-16">
      <div class="lg:col-span-5">
        <p class="text-[0.7rem] font-semibold uppercase tracking-[0.22em] text-foreground-light/45">
          Reserve
        </p>
        <h2 class="mt-5 max-w-[9ch] font-display text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.055em] text-foreground-light text-balance">
          {{ title }}
        </h2>
        <p class="mt-6 max-w-[26rem] text-base leading-[1.75] text-foreground-light/65 md:text-lg">
          {{ description }}
        </p>
        <p class="mt-4 max-w-[26rem] text-sm leading-[1.65] text-foreground-light/40">
          Request only — {{ restaurant.name }} confirms. Nothing is booked instantly.
        </p>

        <div v-if="phoneHref" class="mt-10">
          <UiButton variant="light" size="lg" :href="phoneHref">
            Call {{ phoneDisplay }}
          </UiButton>
          <p class="mt-3 m-0 text-sm text-foreground-light/40">
            Fastest for same-day.
          </p>
        </div>
      </div>

      <div class="rounded-3xl bg-surface p-7 lg:col-span-7 lg:p-10">
        <div v-if="result?.ok" role="status">
          <h3 class="m-0 font-display text-3xl font-bold tracking-[-0.03em]">Request received</h3>
          <p class="my-[0.85rem] mb-5 leading-[1.65] text-muted">
            Thanks — {{ restaurant.name }} will confirm availability. For a faster reply, call
            <a
              v-if="phoneHref"
              :href="phoneHref"
              class="font-semibold text-foreground underline-offset-2 hover:underline"
            >{{ phoneDisplay }}</a><template v-else>{{ phoneDisplay }}</template>.
          </p>
          <div class="flex flex-wrap gap-3">
            <UiButton
              v-if="phoneHref"
              variant="primary"
              :href="phoneHref"
            >
              Call now
            </UiButton>
            <UiButton variant="ghost" @click="result = null">Send another request</UiButton>
          </div>
        </div>

        <form v-else @submit.prevent="submit">
          <div class="mb-6 flex flex-wrap gap-x-5 gap-y-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted" aria-label="Reservation steps">
            <span :class="{ 'text-secondary': step === 1 }">01 Details</span>
            <span :class="{ 'text-secondary': step === 2 }">02 Seating</span>
            <span :class="{ 'text-secondary': step === 3 }">03 Contact</span>
          </div>

          <div v-if="step === 1" class="grid gap-4 lg:grid-cols-3">
            <UiInput
              id="date"
              v-model="form.date"
              label="Date"
              type="date"
              required
              :min="minDate"
              :error="errors.date"
            />
            <UiSelect
              id="time"
              v-model="form.time"
              label="Time"
              required
              :options="timeOptions"
              :error="errors.time"
            />
            <UiSelect
              id="guests"
              v-model="form.guests"
              label="Guests"
              required
              :options="guestOptions"
              :error="errors.guests"
            />
            <p
              v-if="Number(form.guests) >= 6"
              class="m-0 lg:col-span-3 text-sm leading-relaxed text-muted"
            >
              Parties of 6 or more — calling often gets a faster confirmation.
            </p>
          </div>

          <div v-else-if="step === 2" class="grid gap-4">
            <fieldset class="m-0 grid gap-3 border-0 p-0">
              <legend class="mb-2 text-[0.8125rem] font-semibold">Where would you like to sit?</legend>
              <label
                v-for="option in seatingOptions"
                :key="option.id"
                :class="['grid min-h-14 cursor-pointer grid-cols-[auto_1fr] items-center gap-x-3 gap-y-1 rounded-2xl border border-border px-5 py-4', form.seating === option.id && 'border-primary bg-primary/5']"
              >
                <input v-model="form.seating" type="radio" name="seating" :value="option.id">
                <span class="text-[0.9375rem] font-semibold">{{ option.label }}</span>
                <span class="col-start-2 text-[0.8125rem] text-muted">{{ option.hint }}</span>
              </label>
              <p v-if="errors.seating" class="m-0 text-[0.8125rem] text-error" role="alert">{{ errors.seating }}</p>
            </fieldset>

            <UiSelect
              id="occasion"
              v-model="form.occasion"
              label="Occasion"
              :options="occasionOptions"
              :error="errors.occasion"
            />
          </div>

          <div v-else class="grid gap-4">
            <UiInput
              id="name"
              v-model="form.name"
              label="Name"
              required
              autocomplete="name"
              :error="errors.name"
            />
            <UiInput
              id="phone"
              v-model="form.phone"
              label="Phone"
              type="tel"
              required
              autocomplete="tel"
              :error="errors.phone"
            />
            <UiInput
              id="email"
              v-model="form.email"
              label="Email (optional)"
              type="email"
              autocomplete="email"
              :error="errors.email"
            />
            <UiTextarea
              id="notes"
              v-model="form.notes"
              label="Notes (optional)"
              placeholder="Allergies, timing, celebration details…"
              :error="errors.notes"
            />
            <label class="flex gap-3 text-sm leading-6 text-foreground">
              <input v-model="form.consent" class="mt-[0.2rem] size-[1.1rem]" type="checkbox">
              <span>
                I understand this is a reservation request and the restaurant will confirm availability.
              </span>
            </label>
            <p v-if="errors.consent" class="m-0 text-[0.8125rem] text-error" role="alert">{{ errors.consent }}</p>
          </div>

          <p v-if="result && !result.ok" class="m-0 text-[0.8125rem] text-error" role="alert">{{ result.message }}</p>

          <div class="mt-6 flex flex-wrap gap-3">
            <UiButton
              v-if="step > 1"
              type="button"
              variant="ghost"
              :disabled="submitting"
              @click="prevStep"
            >
              Back
            </UiButton>
            <UiButton
              v-if="step < 3"
              type="button"
              variant="primary"
              @click="nextStep"
            >
              Continue
            </UiButton>
            <UiButton
              v-else
              type="submit"
              variant="primary"
              :disabled="submitting"
            >
              {{ submitting ? 'Sending…' : 'Send Reservation Request' }}
            </UiButton>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

