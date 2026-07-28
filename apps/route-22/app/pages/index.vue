<script setup lang="ts">
import { homeContent } from '../../content/home'
import { menusContent } from '../../content/menus'

const { restaurant } = useRestaurant()
const home = useLocalized(homeContent)
const menuTeaser = useLocalized(menusContent.teaser)
const localePath = useLocalePath()

/** Localize internal hrefs on content that still stores EN paths. */
function withLocaleHref<T extends { secondaryHref?: string }>(hero: T) {
  if (!hero.secondaryHref) return hero
  return {
    ...hero,
    secondaryHref: localePath(hero.secondaryHref),
  }
}

function localizeInternalHref(href: string) {
  const [pathAndQuery, hash] = href.split('#')
  const [path, query] = (pathAndQuery || '/').split('?')
  const localized = localePath(path || '/')
  const withQuery = query ? `${localized}?${query}` : localized
  return hash ? `${withQuery}#${hash}` : withQuery
}

function withLocaleCards<T extends { href?: string; ctaHref?: string; cards?: { href?: string }[] }>(
  block: T,
): T {
  const next = { ...block }
  if (next.ctaHref) next.ctaHref = localizeInternalHref(next.ctaHref)
  if (next.href) next.href = localizeInternalHref(next.href)
  if (next.cards) {
    next.cards = next.cards.map((card) =>
      card.href ? { ...card, href: localizeInternalHref(card.href) } : card,
    )
  }
  return next
}

const hero = computed(() => withLocaleHref(home.value.hero))
const paths = computed(() => withLocaleCards(home.value.paths))
const teaser = computed(() => withLocaleCards(menuTeaser.value))

definePageMeta({
  layout: 'default',
})
</script>

<template>
  <div>
    <HeroFullBleed v-bind="hero" />
    <StatementSection v-bind="home.statement" />
    <StackedPaths v-bind="paths" />
    <MenuTeaser v-bind="teaser" />
    <PhilosophySection v-bind="home.philosophy" />
    <QuoteSection v-bind="home.quote" />
    <ReservationSection v-bind="home.reservation" />
    <LocationSection v-bind="home.visit" :restaurant="restaurant" />
  </div>
</template>
