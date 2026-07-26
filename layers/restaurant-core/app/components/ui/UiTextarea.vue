<script setup lang="ts">
defineProps<{
  id: string
  label: string
  modelValue?: string
  error?: string
  rows?: number
  placeholder?: string
}>()

defineEmits<{
  'update:modelValue': [value: string]
}>()
</script>

<template>
  <div class="grid gap-2">
    <label :for="id" class="text-sm font-semibold text-foreground">{{ label }}</label>
    <textarea
      :id="id"
      class="w-full resize-y rounded-2xl border border-border bg-surface-soft px-4 py-3 text-foreground"
      :class="{ 'border-error': error }"
      :rows="rows || 3"
      :value="modelValue"
      :placeholder="placeholder"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? `${id}-error` : undefined"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
    />
    <p v-if="error" :id="`${id}-error`" class="m-0 text-xs text-error" role="alert">{{ error }}</p>
  </div>
</template>
