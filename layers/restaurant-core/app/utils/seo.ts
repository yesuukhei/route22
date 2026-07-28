import type { RestaurantConfig } from '../types/restaurant'

function absoluteUrl(siteUrl: string, path?: string) {
  if (!path) return undefined
  if (/^https?:\/\//i.test(path)) return path
  const base = siteUrl.replace(/\/$/, '')
  return `${base}${path.startsWith('/') ? path : `/${path}`}`
}

export function buildRestaurantJsonLd(restaurant: RestaurantConfig, siteUrl: string) {
  const url = siteUrl.replace(/\/$/, '') || undefined
  const sameAs = restaurant.social.map((s) => s.href).filter(Boolean)
  const logo = absoluteUrl(siteUrl, restaurant.logo)
  const image = absoluteUrl(siteUrl, restaurant.seo.ogImage) || logo

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    '@id': url ? `${url}/#restaurant` : undefined,
    name: restaurant.name,
    alternateName: 'Route 22 Restaurant & Wine Lounge',
    description: restaurant.seo.description,
    url,
    image: image ? [image] : undefined,
    logo,
    telephone: restaurant.contact.phone,
    email: restaurant.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'Tourist Street, Chingeltei District, 1st khoroo',
      addressLocality: 'Ulaanbaatar',
      postalCode: '15160',
      addressCountry: 'MN',
    },
    hasMenu: url ? `${url}/menu` : undefined,
    servesCuisine: ['European', 'Fusion', 'Wine Bar'],
    sameAs: sameAs.length ? sameAs : undefined,
    // Omit aggregateRating, priceRange, openingHours, geo until owner-verified
  }
}

export function useRestaurantSeo(overrides?: {
  title?: string
  description?: string
}) {
  const { restaurant } = useRestaurant()
  const { t } = useI18n()
  const config = useRuntimeConfig()
  const route = useRoute()
  const siteUrl = ((config.public.siteUrl as string) || '').replace(/\/$/, '')

  const seoTitle = computed(() => overrides?.title || t('seo.title'))
  const seoDescription = computed(
    () => overrides?.description || t('seo.description'),
  )

  const canonical = computed(() => {
    if (!siteUrl) return ''
    return `${siteUrl}${route.path === '/' ? '' : route.path}`
  })

  useSeoMeta({
    title: () => seoTitle.value,
    description: () => seoDescription.value,
    ogTitle: () => seoTitle.value,
    ogDescription: () => seoDescription.value,
    ogType: 'website',
    ogImage: () => restaurant.value.seo.ogImage,
    twitterCard: 'summary_large_image',
    twitterTitle: () => seoTitle.value,
    twitterDescription: () => seoDescription.value,
  })

  useHead(() => ({
    link: canonical.value
      ? [{ rel: 'canonical', href: canonical.value }]
      : [],
    script: [
      {
        type: 'application/ld+json',
        key: 'restaurant-jsonld',
        innerHTML: JSON.stringify({
          ...buildRestaurantJsonLd(restaurant.value, siteUrl),
          description: seoDescription.value,
        }),
      },
    ],
  }))
}
