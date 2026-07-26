/** Build a dialable tel: href from a display phone string. */
export function toTelHref(phone: string) {
  const digits = phone.replace(/[^\d+]/g, '')
  return digits ? `tel:${digits}` : undefined
}
