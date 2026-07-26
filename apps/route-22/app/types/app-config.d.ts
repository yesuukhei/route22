import type { RestaurantConfig } from '../../../../layers/restaurant-core/app/types/restaurant'

declare module 'nuxt/schema' {
  interface AppConfigInput {
    restaurant?: RestaurantConfig
  }

  interface AppConfig {
    restaurant: RestaurantConfig
  }
}

export {}
