/**
 * Pick locale-keyed content (CMS-shaped: { en, mn, ... }).
 * Falls back to `en` when the active locale is missing.
 */
export function useLocalized<T>(content: Record<string, T>) {
  const { locale } = useI18n()

  return computed(() => {
    const code = locale.value
    return content[code] ?? content.en ?? Object.values(content)[0]!
  })
}
