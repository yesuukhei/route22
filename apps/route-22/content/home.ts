import type {
  EventItem,
  PathCard,
} from "../../../layers/restaurant-core/app/types/content";

/**
 * Content grounded in public Route 22 research.
 * Media under /media is saved locally from Route 22 public social posts
 * (demo use — confirm licensing before production launch).
 *
 * Homepage roles (Option D):
 * - Hero → invite + menus
 * - Statement → brand position
 * - Paths → place / experience (Wine / Private / Terrace)
 * - Private → dedicated rooms + catering CTA
 * - Events → dated public nights
 * - Menu teaser → food boards (Dinner / Brunch / Lunch)
 * - Quote → one guest voice before reserve
 * - Reservation / Visit → convert + logistics
 */
const img = {
  hero: "https://www.pages.mn/images/covers/951f6-33135313_229143467819354_3962607161674039296_o.jpg",
  intro: "/media/intro-team.jpg",
  terrace: "/media/terrace.jpg",
  /** Stable CloudFront — brick, flowers, wine glasses */
  wineTable:
    "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=960/Q524tReNnAnmuqp47fjlz0kK7VXPm9KjB7yVl7QJUI",
  privateRoom: "/media/private-room.png",
  events: "/media/events.jpg",
  diningRoom:
    "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=960/Q524tReNnAnmuqp47go2s3eypWEW7OayG9tI37jASN",
  longTable:
    "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=960/Q524tReNnAnmuqp47fjlz0kK7VXPm9KjB7yVl7QJUI",
  wineLounge:
    "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=960/Q524tReNnAnmuqp47fXpr79NhZhuRztPL419rtjHlf",
  prawns:
    "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=960/Q524tReNnAnmuqp47fwzPMzXuWC4cnkBVK3pXwvnKX",
  street:
    "https://d3fphkxyf5o5bm.cloudfront.net/image-resize/format=webp,w=960/Q524tReNnAnmuqp47gfwqnXJ4jCogJpkaxWALEbVP3",
};

export const homeContent = {
  hero: {
    headline: "Dinner and wine on Tourist Street.",
    tagline: "Serving unforgettable memories since 2017",
    image: img.hero,
    imageAlt: "Route 22 restaurant on Tourist Street, Ulaanbaatar",
    primaryLabel: "Reserve a Table",
    secondaryLabel: "View menus",
    secondaryHref: "/menu",
  },

  statement: {
    title: "Brick walls. Soft loft light.",
    body: "Flowers on the table. European-fusion plates. Wine meant for lingering.",
    image: img.intro,
    imageAlt: "Route 22 team outside the restaurant and wine lounge",
  },

  paths: {
    title: "The rooms",
    description: "Warm brick, wine, or open terrace.",
    cards: [
      {
        id: "wine",
        index: "01",
        title: "Wine",
        body: "150+ bottles under loft light. Stay for another pour.",
        image: img.wineTable,
        imageAlt:
          "Table set with wine glasses, fresh flowers, and brick wall at Route 22",
        actionLabel: "Ask about wine",
        occasion: "date-night",
      },
      {
        id: "private",
        index: "02",
        title: "Private",
        body: "Close the brick room for two — or the whole table.",
        image: img.privateRoom,
        imageAlt: "Private dining room with a long set table at Route 22",
        actionLabel: "Ask about a private room",
        href: "/menu#catering",
      },
      {
        id: "terrace",
        index: "03",
        title: "Terrace",
        body: "Tourist Street air. Evening light.",
        image: img.terrace,
        imageAlt: "Route 22 exterior terrace at dusk",
        actionLabel: "Request terrace seating",
        seating: "terrace",
      },
    ] satisfies PathCard[],
  },

  private: {
    title: "Close the room.",
    body: "Private dining for birthdays, corporate lunches, and full buyouts — with wine service when the night calls for it.",
    note: "Share the date and headcount. Route 22 confirms what’s possible — nothing is booked until they reply.",
    image: img.privateRoom,
    imageAlt: "Private dining room with a long set table at Route 22",
    actionLabel: "Plan a gathering",
    actionHref: "/menu#catering",
  },

  events: {
    title: "Sample nights.",
    description: "Example evenings — the kind of nights Route 22 hosts.",
    note: "Sample calendar for this concept demo.",
    items: [
      {
        id: "wine-tasting",
        dateLabel: "Fri · Aug 8",
        timeLabel: "7:00 PM",
        title: "Guided tasting",
        body: "A short flight with the wine expert.",
        image: img.wineTable,
        imageAlt:
          "Table with wine glasses and flowers ready for a tasting",
        occasion: "date-night",
        actionLabel: "Request seats",
      },
      {
        id: "chef-table",
        dateLabel: "Thu · Aug 14",
        timeLabel: "7:30 PM",
        title: "Chef’s table",
        body: "A set evening around the kitchen. Limited seats.",
        image: img.prawns,
        imageAlt: "Plated prawns with caviar for a chef’s table night",
        occasion: "celebration",
        actionLabel: "Request seats",
      },
      {
        id: "late-lounge",
        dateLabel: "Sat · Aug 30",
        timeLabel: "9:00 PM",
        title: "Late lounge",
        body: "Later pours after the dinner rush.",
        image: img.wineLounge,
        imageAlt: "Wine lounge seating under loft light after dinner",
        occasion: "other",
        actionLabel: "Request seats",
      },
    ] satisfies EventItem[],
  },

  /**
   * Guest-voice line for demo — paraphrased from public review themes.
   */
  quote: {
    eyebrow: "The room",
    caption: "Brick · loft light · flowers",
    quote:
      "Brick walls, loft light, and flowers on the table — a cozy room that makes you linger over fusion plates and wine.",
    attribution: "Guest reviews",
    context: "Trip.com · Tripadvisor",
    images: [
      {
        id: "dining-room",
        src: img.diningRoom,
        alt: "Route 22 dining room with exposed brick, loft lighting, and wine shelving",
      },
      {
        id: "long-table",
        src: img.longTable,
        alt: "Long table with fresh flowers, wine glasses, and a brick wall behind",
      },
      {
        id: "wine-lounge",
        src: img.wineLounge,
        alt: "Wine lounge with white brick, pendant lights, and floor-to-ceiling bottles",
      },
      {
        id: "prawns",
        src: img.prawns,
        alt: "Plated prawns with caviar at Route 22",
      },
      {
        id: "street",
        src: img.street,
        alt: "Route 22 brick storefront on Tourist Street",
      },
    ],
  },

  reservation: {
    title: "Request a table.",
    description:
      "We’ll confirm your request — or call now. Parties of 6+, calling is often faster.",
  },

  visit: {
    title: "Find us",
    description: "Tourist Street, Chingeltei — steps from the square.",
    image: img.street,
    imageAlt: "Route 22 brick storefront on Tourist Street",
    verificationNote: "",
  },
};
