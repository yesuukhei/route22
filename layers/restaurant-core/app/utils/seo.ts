import type { RestaurantConfig } from '../types/restaurant'

export function buildRestaurantJsonLd(restaurant: RestaurantConfig, siteUrl: string) {
  const url = siteUrl || undefined

  return {
    '@context': 'https://schema.org',
    '@type': 'Restaurant',
    name: restaurant.name,
    description: restaurant.seo.description,
    url,
    telephone: restaurant.contact.phone,
    email: restaurant.contact.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: restaurant.contact.address,
      addressLocality: 'Ulaanbaatar',
      addressCountry: 'MN',
    },
    servesCuisine: ['European', 'Wine bar'],
    // Intentionally omit aggregateRating, priceRange, and openingHours until verified
  }
}

export function useRestaurantSeo() {
  const { restaurant } = useRestaurant()
  const config = useRuntimeConfig()
  const siteUrl = config.public.siteUrl as string

  useSeoMeta({
    title: () => restaurant.value.seo.title,
    description: () => restaurant.value.seo.description,
    ogTitle: () => restaurant.value.seo.title,
    ogDescription: () => restaurant.value.seo.description,
    ogType: 'website',
    ogImage: () => restaurant.value.seo.ogImage,
    twitterCard: 'summary_large_image',
    twitterTitle: () => restaurant.value.seo.title,
    twitterDescription: () => restaurant.value.seo.description,
  })

  useHead(() => ({
    link: siteUrl
      ? [{ rel: 'canonical', href: siteUrl }]
      : [],
    script: [
      {
        type: 'application/ld+json',
        innerHTML: JSON.stringify(buildRestaurantJsonLd(restaurant.value, siteUrl)),
      },
    ],
  }))
}
