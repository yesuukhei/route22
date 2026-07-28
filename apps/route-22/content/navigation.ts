import type { NavItem } from '../../../layers/restaurant-core/app/types/restaurant'

/**
 * Fallback nav for app.config / schema.
 * Runtime UI uses `useSiteNav()` (locale-aware labels + paths).
 */
export const navigation: NavItem[] = [
  { label: 'Rooms', href: '/#paths' },
  { label: 'Nights', href: '/#events' },
  { label: 'Menu', href: '/menu' },
  { label: 'Visit', href: '/#visit' },
]
