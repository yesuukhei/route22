import { navigation } from '../content/navigation'

export default defineAppConfig({
  restaurant: {
    id: 'route-22',
    name: 'Route 22',
    logo: '/logo.jpg',
    tagline: 'Dinner and wine on Tourist Street — since 2017.',
    disclaimer: 'Route 22 Restaurant & Wine Lounge, Ulaanbaatar.',
    navigation,

    contact: {
      phone: '7707 4705',
      email: 'contact@route22.mn',
      address: 'Tourist Street, Chingeltei District, 1st khoroo, Ulaanbaatar 15160',
      mapUrl: 'https://maps.google.com/?q=Route+22+Restaurant+Tourist+Street+Ulaanbaatar',
      verified: false,
    },

    hours: [
      { label: 'Sun–Fri', value: '11:00 AM – 11:00 PM' },
      { label: 'Sat', value: '10:00 AM – 10:30 PM' },
    ],

    social: [
      { label: 'Facebook', href: 'https://www.facebook.com/route.ub' },
      { label: 'Instagram', href: 'https://www.instagram.com/route.ub/' },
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
      title: 'Route 22 — Restaurant & Wine Lounge, Ulaanbaatar',
      description:
        'Come for dinner, stay for the wine. European plates and a long wine list on Tourist Street, Ulaanbaatar.',
      ogImage: 'https://www.pages.mn/images/covers/951f6-33135313_229143467819354_3962607161674039296_o.jpg',
    },
  },
})
