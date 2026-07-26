import { navigation } from '../content/navigation'

export default defineAppConfig({
  restaurant: {
    id: 'route-22',
    name: 'Route 22',
    logo: '/logo.jpg',
    tagline: 'Restaurant & Wine Lounge on Tourist Street, Ulaanbaatar.',
    disclaimer: 'Unofficial design concept for Route 22 Restaurant & Wine Lounge.',
    navigation,

    contact: {
      phone: '7707 4705',
      email: 'contact@route22.mn',
      address: 'Tourist Street, Chingeltei District, 1st khoroo, Ulaanbaatar 15160',
      mapUrl: 'https://maps.google.com/?q=Route+22+Restaurant+Tourist+Street+Ulaanbaatar',
      verified: false,
    },

    hours: [
      { label: 'Sun–Fri', value: '11:00 AM – 11:00 PM', placeholder: true },
      { label: 'Sat', value: '10:00 AM – 10:30 PM', placeholder: true },
    ],

    social: [
      { label: 'Facebook', href: 'https://www.facebook.com/Route22Mongolia' },
    ],

    theme: {
      preset: 'modern-european',
    },

    features: {
      menu: true,
      wine: true,
      terrace: true,
      events: true,
      gallery: false,
      reservation: true,
      catering: true,
      onlinePayment: false,
      realtimeAvailability: false,
    },

    seo: {
      title: 'Route 22 | Restaurant & Wine Lounge, Ulaanbaatar',
      description:
        'European-fusion dining and wine on Tourist Street — brunch, terrace season, and gatherings in central Ulaanbaatar. Unofficial design concept.',
      ogImage: 'https://www.pages.mn/images/covers/951f6-33135313_229143467819354_3962607161674039296_o.jpg',
    },
  },
})
