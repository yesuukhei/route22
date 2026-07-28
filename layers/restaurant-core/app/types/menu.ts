export interface MenuItem {
  id: string
  name: string
  description?: string
  price?: number
  currency?: 'MNT'
  category: string
  dietaryTags?: string[]
  available?: boolean
  placeholder?: boolean
  image?: string
  imageAlt?: string
}

export interface MenuCategory {
  id: string
  label: string
  description?: string
  items: MenuItem[]
}

export interface MenuImage {
  src: string
  alt: string
}

/** Photo-led signature dish callouts on a menu board. */
export interface MenuSignature {
  id: string
  name: string
  description?: string
  image: string
  imageAlt: string
}

/** A full menu board (e.g. dinner à la carte, brunch, lunch). */
export interface MenuBoard {
  id: string
  label: string
  description?: string
  note?: string
  images?: MenuImage[]
  signatures?: MenuSignature[]
  categories: MenuCategory[]
}

/** Homepage photo teaser card → /menu. */
export interface MenuTeaserCard {
  id: string
  label: string
  caption: string
  href: string
  image: string
  imageAlt: string
  video?: string
}
