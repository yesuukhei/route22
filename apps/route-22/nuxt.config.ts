import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const currentDir = dirname(fileURLToPath(import.meta.url))

export default defineNuxtConfig({
  extends: [join(currentDir, '../../layers/restaurant-core')],

  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  css: [join(currentDir, './app/assets/css/brand.css')],

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    reservationProvider: process.env.NUXT_RESERVATION_PROVIDER || 'mock',
    reservationWebhookUrl: process.env.NUXT_RESERVATION_WEBHOOK_URL || '',
    reservationEmailTo: process.env.NUXT_RESERVATION_EMAIL_TO || '',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    },
  },

  app: {
    head: {
      title: 'Route 22 — Restaurant & Wine Lounge',
    },
  },
})
