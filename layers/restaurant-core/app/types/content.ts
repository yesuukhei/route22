export interface ExperienceItem {
  id: string
  title: string
  description: string
  image: string
  alt: string
  href: string
  actionLabel: string
}

/** Public guest nights (tastings, brunch specials) — not private catering. */
export interface EventItem {
  id: string
  /** Short calendar label, e.g. "Fri · Aug 8" */
  dateLabel: string
  /** Optional time window, e.g. "7:00 PM" */
  timeLabel?: string
  title: string
  body: string
  image: string
  imageAlt: string
  occasion: 'none' | 'date-night' | 'celebration' | 'private' | 'other'
  actionLabel: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
  aspect?: 'portrait' | 'landscape' | 'square'
}

export interface WineCategory {
  id: string
  label: string
  description: string
}

export interface PathCard {
  id: string
  index: string
  title: string
  body: string
  image: string
  imageAlt: string
  actionLabel: string
  href?: string
  seating?: 'terrace' | 'indoor' | 'no-preference'
  occasion?: 'none' | 'date-night' | 'celebration' | 'private' | 'other'
}

export interface IntroAttribute {
  id: string
  label: string
  description: string
}
