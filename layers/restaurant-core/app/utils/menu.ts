/** Format menu prices for MN display; em dash when unknown. */
export function formatMenuPrice(price?: number, currency: 'MNT' = 'MNT') {
  if (price == null) return '—'
  return new Intl.NumberFormat('en-MN', {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  }).format(price)
}
