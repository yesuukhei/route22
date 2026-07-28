import type { NavItem } from '../types/restaurant'

/** Locale-aware primary nav. Labels come from i18n; paths from localePath. */
export function useSiteNav() {
  const { t } = useI18n()
  const localePath = useLocalePath()

  return computed<NavItem[]>(() => {
    const home = localePath('/')
    return [
      { label: t('nav.rooms'), href: `${home}#paths` },
      { label: t('nav.nights'), href: `${home}#events` },
      { label: t('nav.menu'), href: localePath('/menu') },
      { label: t('nav.visit'), href: `${home}#visit` },
    ]
  })
}
