<script setup lang="ts">
defineProps<{
  id: string
  label: string
  modelValue?: string | number
  error?: string
  required?: boolean
  options: { label: string, value: string | number }[]
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="grid gap-2">
    <label :for="id" class="text-sm font-semibold text-foreground">
      {{ label }}
      <span v-if="required" class="ml-1 text-primary" aria-hidden="true">*</span>
    </label>
    <select
      :id="id"
      class="min-h-12 w-full rounded-2xl border border-border bg-surface-soft px-4 py-3 text-foreground"
      :class="{ 'border-error': error }"
      :value="modelValue"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
      @change="$emit('update:modelValue', ($event.target as HTMLSelectElement).value)"
    >
      <option
        v-for="option in options"
        :key="String(option.value)"
        :value="option.value"
      >
        {{ option.label }}
      </option>
    </select>
    <p v-if="error" :id="`${id}-error`" class="m-0 text-xs text-error" role="alert">{{ error }}</p>
  </div>
</template>
