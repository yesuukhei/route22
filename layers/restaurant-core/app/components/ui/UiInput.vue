<script setup lang="ts">
defineProps<{
  id: string
  label: string
  type?: string
  modelValue?: string | number
  error?: string
  hint?: string
  required?: boolean
  autocomplete?: string
  min?: string | number
  max?: string | number
  placeholder?: string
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
    <input
      :id="id"
      class="min-h-12 w-full rounded-2xl border border-border bg-surface-soft px-4 py-3 text-foreground outline-none transition-colors focus:border-primary"
      :class="{ 'border-error': error }"
      :type="type || 'text'"
      :value="modelValue"
      :required="required"
      :autocomplete="autocomplete"
      :min="min"
      :max="max"
      :placeholder="placeholder"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-error` : hint ? `${id}-hint` : undefined"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    >
    <p v-if="hint && !error" :id="`${id}-hint`" class="m-0 text-xs text-muted">{{ hint }}</p>
    <p v-if="error" :id="`${id}-error`" class="m-0 text-xs text-error" role="alert">{{ error }}</p>
  </div>
</template>
