/** Map static hour labels from app.config to i18n keys. */
const HOUR_LABEL_KEYS: Record<string, string> = {
  'Sun–Fri': 'hours.sunFri',
  Sat: 'hours.sat',
}

export function localizeHourLabel(label: string, t: (key: string) => string) {
  const key = HOUR_LABEL_KEYS[label]
  return key ? t(key) : label
}
