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
 * - Events → dated public nights
 * - Menu teaser → food boards (Dinner / Brunch / Lunch)
 * - Reservation / Visit → convert + logistics
 */
const img = {
  hero: "https://www.pages.mn/images/covers/951f6-33135313_229143467819354_3962607161674039296_o.jpg",
  intro: "/media/intro-team.jpg",
  terrace: "/media/terrace.jpg",
  wineCellar: "/media/wine-cellar.jpg",
  wineBar: "/media/wine-bar.jpg",
  privateRoom: "/media/private-room.png",
  events: "/media/events.jpg",
  /** Distinct public event photos (not reused from Rooms) */
  eventTasting:
    "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=80",
  eventChef:
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1400&q=80",
  eventLounge:
    "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=1400&q=80",
};

export const homeContent = {
  hero: {
    headline: "Dinner and wine on Tourist Street.",
    image: img.hero,
    imageAlt: "Route 22 restaurant on Tourist Street, Ulaanbaatar",
    primaryLabel: "Reserve a Table",
    secondaryLabel: "View menus",
    secondaryHref: "/menu",
  },

  statement: {
    title: "A wine lounge for the city.",
    body: "European-fusion plates. Long pours. Nights that don’t rush.",
    image: img.intro,
    imageAlt: "Route 22 team outside the restaurant and wine lounge",
  },

  paths: {
    title: "The rooms",
    description: "Wine, private, or terrace.",
    cards: [
      {
        id: "wine",
        index: "01",
        title: "Wine",
        body: "150+ selections. Built for lingering.",
        image: img.wineCellar,
        imageAlt: "Route 22 wine collection on display",
        actionLabel: "Ask about wine",
        occasion: "date-night",
      },
      {
        id: "private",
        index: "02",
        title: "Private",
        body: "Close the room. Make it yours.",
        image: img.privateRoom,
        imageAlt: "Private dining room with a long set table at Route 22",
        actionLabel: "Ask about a private room",
        href: "/menu#catering",
      },
      {
        id: "terrace",
        index: "03",
        title: "Terrace",
        body: "Tourist Street, open air.",
        image: img.terrace,
        imageAlt: "Route 22 exterior terrace at dusk",
        actionLabel: "Request terrace seating",
        seating: "terrace",
      },
    ] satisfies PathCard[],
  },

  events: {
    title: "This month.",
    description: "Public nights worth planning for.",
    items: [
      {
        id: "wine-tasting",
        dateLabel: "Fri · Aug 8",
        timeLabel: "7:00 PM",
        title: "Guided tasting",
        body: "A short flight with the wine expert.",
        image: img.eventTasting,
        imageAlt: "Wine glasses poured for a guided tasting",
        occasion: "date-night",
        actionLabel: "Request seats",
      },
      {
        id: "chef-table",
        dateLabel: "Thu · Aug 14",
        timeLabel: "7:30 PM",
        title: "Chef’s table",
        body: "A set evening around the kitchen. Limited seats.",
        image: img.eventChef,
        imageAlt: "Plated fine-dining course for a chef’s table night",
        occasion: "celebration",
        actionLabel: "Request seats",
      },
      {
        id: "late-lounge",
        dateLabel: "Sat · Aug 30",
        timeLabel: "9:00 PM",
        title: "Late lounge",
        body: "Later pours after the dinner rush.",
        image: img.eventLounge,
        imageAlt: "Evening cocktails and lounge pours at the bar",
        occasion: "other",
        actionLabel: "Request seats",
      },
    ] satisfies EventItem[],
  },

  reservation: {
    title: "Request a table.",
    description: "We’ll confirm your request — or call now.",
  },

  visit: {
    title: "Find us",
    description: "Tourist Street, Chingeltei — steps from the square.",
    image: img.terrace,
    imageAlt: "Route 22 exterior on Tourist Street",
    verificationNote: "Hours from public listings — confirm before you visit.",
  },
};
