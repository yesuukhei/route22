import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const currentDir = dirname(fileURLToPath(import.meta.url))

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',

  modules: ['@nuxt/fonts'],

  css: [join(currentDir, './app/assets/css/main.css'), 'lenis/dist/lenis.css'],

  components: [
    { path: join(currentDir, './app/components'), pathPrefix: false },
    {
      path: join(currentDir, './app/features'),
      pathPrefix: false,
      // Feature folders: hero/HeroFullBleed.vue → HeroFullBleed
      pattern: '**/*.vue',
    },
  ],

  imports: {
    dirs: [
      join(currentDir, './app/composables'),
      join(currentDir, './app/utils'),
    ],
  },

  fonts: {
    families: [
      {
        name: 'Plus Jakarta Sans',
        provider: 'google',
        weights: [400, 500, 600, 700, 800],
      },
      {
        name: 'Instrument Serif',
        provider: 'google',
        weights: [400],
      },
    ],
  },

  runtimeConfig: {
    reservationProvider: 'mock',
    reservationWebhookUrl: '',
    reservationEmailTo: '',
    public: {
      siteUrl: '',
    },
  },

  app: {
    head: {
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'theme-color', content: '#121211' },
      ],
    },
  },
})
