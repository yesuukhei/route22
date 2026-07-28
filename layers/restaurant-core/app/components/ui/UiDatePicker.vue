<script setup lang="ts">
/**
 * Month-grid date picker — stores YYYY-MM-DD.
 * Restaurant-simple: min today, optional max window, no availability heatmaps.
 */
const props = withDefaults(
  defineProps<{
    id: string
    label: string
    modelValue?: string
    error?: string
    required?: boolean
    /** YYYY-MM-DD inclusive */
    min?: string
    /** YYYY-MM-DD inclusive — default ~60 days out */
    max?: string
  }>(),
  {
    modelValue: '',
  },
)

const emit = defineEmits<{
  'update:modelValue': [value: string]
}>()

const { locale, t } = useI18n()

function parseISO(value: string): Date | null {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return null
  const [y, m, d] = value.split('-').map(Number)
  if (!y || !m || !d) return null
  const date = new Date(y, m - 1, d)
  if (date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null
  return date
}

function toISO(date: Date): string {
  const y = date.getFullYear()
  const m = String(date.getMonth() + 1).padStart(2, '0')
  const d = String(date.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

const today = startOfDay(new Date())

const minDate = computed(() => parseISO(props.min || '') || today)
const maxDate = computed(() => {
  if (props.max) return parseISO(props.max) || null
  const end = new Date(today)
  end.setDate(end.getDate() + 60)
  return end
})

const view = ref(startOfDay(parseISO(props.modelValue || '') || minDate.value))

watch(
  () => props.modelValue,
  (value) => {
    const parsed = parseISO(value || '')
    if (parsed) view.value = startOfDay(parsed)
  },
)

const monthLabel = computed(() =>
  new Intl.DateTimeFormat(locale.value, { month: 'long', year: 'numeric' }).format(view.value),
)

/** Monday-first weekdays for locale. */
const weekdayLabels = computed(() => {
  const formatter = new Intl.DateTimeFormat(locale.value, { weekday: 'short' })
  // 2024-01-01 was a Monday
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date(2024, 0, 1 + i)
    return formatter.format(d)
  })
})

type DayCell = {
  key: string
  iso: string
  day: number
  inMonth: boolean
  disabled: boolean
  selected: boolean
  today: boolean
}

const cells = computed((): DayCell[] => {
  const year = view.value.getFullYear()
  const month = view.value.getMonth()
  const first = new Date(year, month, 1)
  // Monday = 0 … Sunday = 6
  const mondayOffset = (first.getDay() + 6) % 7
  const start = new Date(year, month, 1 - mondayOffset)
  const selected = props.modelValue
  const min = minDate.value
  const max = maxDate.value
  const todayIso = toISO(today)

  return Array.from({ length: 42 }, (_, i) => {
    const date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i)
    const iso = toISO(date)
    const inMonth = date.getMonth() === month
    const beforeMin = date < min
    const afterMax = max ? date > max : false
    return {
      key: iso,
      iso,
      day: date.getDate(),
      inMonth,
      disabled: beforeMin || afterMax,
      selected: selected === iso,
      today: iso === todayIso,
    }
  })
})

const canPrev = computed(() => {
  const prevMonthLast = new Date(view.value.getFullYear(), view.value.getMonth(), 0)
  return prevMonthLast >= minDate.value
})

const canNext = computed(() => {
  const max = maxDate.value
  if (!max) return true
  const nextMonthFirst = new Date(view.value.getFullYear(), view.value.getMonth() + 1, 1)
  return nextMonthFirst <= max
})

function shiftMonth(delta: number) {
  const next = new Date(view.value.getFullYear(), view.value.getMonth() + delta, 1)
  view.value = next
}

function selectDay(cell: DayCell) {
  if (cell.disabled) return
  emit('update:modelValue', cell.iso)
}
</script>

<template>
  <div class="grid gap-2">
    <div class="flex items-baseline justify-between gap-3">
      <label :id="`${id}-label`" class="text-sm font-semibold text-foreground">
        {{ label }}
        <span v-if="required" class="ml-1 text-primary" aria-hidden="true">*</span>
      </label>
      <p
        v-if="modelValue"
        class="m-0 text-xs font-medium tracking-[0.02em] text-muted"
      >
        {{
          new Intl.DateTimeFormat(locale, {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
          }).format(parseISO(modelValue) || today)
        }}
      </p>
    </div>

    <div
      :id="id"
      class="overflow-hidden rounded-2xl border border-border bg-surface-soft p-3 sm:p-4"
      :class="{ 'border-error': error }"
      role="group"
      :aria-labelledby="`${id}-label`"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
      :aria-required="required || undefined"
    >
      <div class="mb-3 flex items-center justify-between gap-2">
        <button
          type="button"
          class="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-35"
          :disabled="!canPrev"
          :aria-label="t('reservation.prevMonth')"
          @click="shiftMonth(-1)"
        >
          <span aria-hidden="true" class="text-lg leading-none">‹</span>
        </button>
        <p class="m-0 font-display text-sm font-semibold tracking-[-0.01em] text-foreground sm:text-base">
          {{ monthLabel }}
        </p>
        <button
          type="button"
          class="inline-flex size-9 items-center justify-center rounded-full border border-border bg-surface text-foreground transition-colors hover:border-primary/40 disabled:cursor-not-allowed disabled:opacity-35"
          :disabled="!canNext"
          :aria-label="t('reservation.nextMonth')"
          @click="shiftMonth(1)"
        >
          <span aria-hidden="true" class="text-lg leading-none">›</span>
        </button>
      </div>

      <div
        class="grid grid-cols-7 gap-1 text-center"
        role="grid"
        :aria-label="monthLabel"
      >
        <div
          v-for="weekday in weekdayLabels"
          :key="weekday"
          class="pb-1 text-[0.65rem] font-semibold uppercase tracking-[0.12em] text-muted"
          role="columnheader"
          aria-hidden="true"
        >
          {{ weekday }}
        </div>

        <button
          v-for="cell in cells"
          :key="cell.key"
          type="button"
          role="gridcell"
          class="relative flex aspect-square items-center justify-center rounded-xl text-sm font-semibold transition-colors"
          :class="[
            cell.disabled && 'cursor-not-allowed text-muted/30',
            !cell.disabled && !cell.selected && cell.inMonth && 'text-foreground hover:bg-primary/10',
            !cell.disabled && !cell.selected && !cell.inMonth && 'text-muted/40 hover:bg-primary/5',
            cell.selected && 'bg-primary text-foreground-light hover:bg-primary',
            cell.today && !cell.selected && 'ring-1 ring-inset ring-[var(--brass-soft)]',
          ]"
          :disabled="cell.disabled"
          :aria-selected="cell.selected"
          :tabindex="cell.selected || (!modelValue && cell.today) ? 0 : -1"
          @click="selectDay(cell)"
        >
          {{ cell.day }}
        </button>
      </div>
    </div>

    <!-- Keep ISO value in the form tree for native constraint APIs / autofill tools -->
    <input
      type="hidden"
      :name="id"
      :value="modelValue"
      :required="required"
    >

    <p v-if="error" :id="`${id}-error`" class="m-0 text-xs text-error" role="alert">{{ error }}</p>
  </div>
</template>
