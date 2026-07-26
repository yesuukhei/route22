export interface RestaurantContact {
  phone: string
  email: string
  address: string
  mapUrl?: string
  /** Mark unverified demo data in UI */
  verified?: boolean
}

export interface RestaurantHours {
  label: string
  value: string
  placeholder?: boolean
}

export interface NavItem {
  label: string
  href: string
}

export interface RestaurantFeatures {
  menu: boolean
  wine: boolean
  terrace: boolean
  events: boolean
  gallery: boolean
  reservation: boolean
  catering?: boolean
  onlinePayment: boolean
  realtimeAvailability: boolean
}

export interface RestaurantConfig {
  id: string
  name: string
  /** Public path to brand mark, e.g. `/logo.jpg` */
  logo?: string
  tagline: string
  disclaimer: string
  navigation: NavItem[]
  contact: RestaurantContact
  hours: RestaurantHours[]
  social: { label: string, href: string }[]
  theme: { preset: string }
  features: RestaurantFeatures
  seo: {
    title: string
    description: string
    ogImage?: string
  }
}
