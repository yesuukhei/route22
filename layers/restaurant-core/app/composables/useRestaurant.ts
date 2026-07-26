import type { RestaurantConfig } from '../types/restaurant'

export function useRestaurant() {
  const config = useAppConfig()
  const restaurant = computed(() => config.restaurant as RestaurantConfig)

  if (import.meta.dev && !restaurant.value?.id) {
    console.warn('[restaurant-core] Missing app.config restaurant configuration.')
  }

  return {
    restaurant,
    features: computed(() => restaurant.value.features),
    contact: computed(() => restaurant.value.contact),
  }
}
