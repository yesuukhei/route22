import type { NavItem } from '../../../layers/restaurant-core/app/types/restaurant'

/** Absolute-ish hrefs so nav works from / and /menu. */
export const navigation: NavItem[] = [
  { label: 'Rooms', href: '/#paths' },
  { label: 'Nights', href: '/#events' },
  { label: 'Menu', href: '/menu' },
  { label: 'Visit', href: '/#visit' },
]
