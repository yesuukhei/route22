import type {
  EventItem,
  PathCard,
} from "../../../layers/restaurant-core/app/types/content";

/**
 * Homepage copy — invite voice (plain, warm, specific).
 * EN and MN share facts + media; wording is not 1:1.
 *
 * Locale shape is CMS-ready: { en, mn }.
 */
const img = {
  hero: "https://www.pages.mn/images/covers/951f6-33135313_229143467819354_3962607161674039296_o.jpg",
  intro: "/media/intro-team.jpg",
  terrace: "/media/terrace.jpg",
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

const homeEn = {
  hero: {
    headline: "Come for dinner. Stay for the wine.",
    tagline: "Tourist Street, Ulaanbaatar — since 2017",
    image: img.hero,
    imageAlt: "Route 22 restaurant on Tourist Street, Ulaanbaatar",
    primaryLabel: "Book a table",
    secondaryLabel: "See the menu",
    secondaryHref: "/menu",
  },

  statement: {
    title: "A warm brick room for a long evening.",
    body: "European plates, flowers on the table, and a wine list worth sitting with. Come hungry — leave when you’re ready.",
    image: img.intro,
    imageAlt: "Route 22 team outside the restaurant and wine lounge",
  },

  paths: {
    title: "Where to sit",
    description: "Wine lounge, a private room, or the terrace — pick what fits the night.",
    cards: [
      {
        id: "wine",
        index: "01",
        title: "Wine lounge",
        body: "Over 150 bottles. Soft light. Easy to order one more glass.",
        image: img.wineTable,
        imageAlt:
          "Table set with wine glasses, fresh flowers, and brick wall at Route 22",
        actionLabel: "Ask about wine",
        occasion: "date-night",
      },
      {
        id: "private",
        index: "02",
        title: "Private room",
        body: "For two, or for the whole table. Birthdays, work dinners, quiet nights.",
        image: img.privateRoom,
        imageAlt: "Private dining room with a long set table at Route 22",
        actionLabel: "Ask about the private room",
        href: "/menu#catering",
      },
      {
        id: "terrace",
        index: "03",
        title: "Terrace",
        body: "Outside on Tourist Street when the weather’s good.",
        image: img.terrace,
        imageAlt: "Route 22 exterior terrace at dusk",
        actionLabel: "Ask for terrace seats",
        seating: "terrace",
      },
    ] satisfies PathCard[],
  },

  private: {
    title: "Need the room to yourselves?",
    body: "We host birthdays, team lunches, and full takeovers — with wine service if you want it.",
    note: "Tell us the date and how many people. We’ll check what’s free and get back to you.",
    image: img.privateRoom,
    imageAlt: "Private dining room with a long set table at Route 22",
    actionLabel: "Plan a gathering",
    actionHref: "/menu#catering",
  },

  events: {
    title: "Nights worth coming for",
    description: "Tastings, chef’s table, late pours — ask what’s on when you book.",
    note: "Dates change — call or message us for what’s next.",
    items: [
      {
        id: "wine-tasting",
        dateLabel: "Fri · Aug 8",
        timeLabel: "7:00 PM",
        title: "Wine tasting",
        body: "A short flight with someone who knows the list.",
        image: img.wineTable,
        imageAlt: "Table with wine glasses and flowers ready for a tasting",
        occasion: "date-night",
        actionLabel: "Ask for seats",
      },
      {
        id: "chef-table",
        dateLabel: "Thu · Aug 14",
        timeLabel: "7:30 PM",
        title: "Chef’s table",
        body: "A set night near the kitchen. Not many seats.",
        image: img.prawns,
        imageAlt: "Plated prawns with caviar for a chef’s table night",
        occasion: "celebration",
        actionLabel: "Ask for seats",
      },
      {
        id: "late-lounge",
        dateLabel: "Sat · Aug 30",
        timeLabel: "9:00 PM",
        title: "Late lounge",
        body: "Come after dinner for another glass.",
        image: img.wineLounge,
        imageAlt: "Wine lounge seating under loft light after dinner",
        occasion: "other",
        actionLabel: "Ask for seats",
      },
    ] satisfies EventItem[],
  },

  quote: {
    eyebrow: "From guests",
    caption: "Brick · wine · a table you don’t rush",
    quote:
      "Cozy brick room, good wine, and food you want to linger over — the kind of place you stay longer than you planned.",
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
    title: "Book a table",
    description:
      "Send a request and we’ll confirm — or just call. For 6 or more, calling is usually faster.",
  },

  visit: {
    title: "Come find us",
    description: "Tourist Street, Chingeltei — a short walk from the square.",
    image: img.street,
    imageAlt: "Route 22 brick storefront on Tourist Street",
    verificationNote: "",
  },
};

const homeMn = {
  hero: {
    headline: "Оройн хоолоор ирээд, дарсаа ууж суу.",
    tagline: "Жуулчны гудамж, Улаанбаатар — 2017 оноос",
    image: img.hero,
    imageAlt: "Улаанбаатарын Жуулчны гудамж дахь Route 22 ресторан",
    primaryLabel: "Ширээ захиалах",
    secondaryLabel: "Цэс харах",
    secondaryHref: "/menu",
  },

  statement: {
    title: "Удаан суух дулаан тоосгон өрөө.",
    body: "Европ хоол, ширээн дээр цэцэг, удаан ууж болох дарсны цэс. Өлсөж ирээд — дууссан үедээ яв.",
    image: img.intro,
    imageAlt: "Route 22-ийн баг ресторан, дарсны лаунжийн гадаа",
  },

  paths: {
    title: "Хаана суух вэ",
    description: "Дарсны лаунж, хувийн өрөө, эсвэл террас — оройнхоо зориулалтаар сонго.",
    cards: [
      {
        id: "wine",
        index: "01",
        title: "Дарсны лаунж",
        body: "150 гаруй шил. Зөөлөн гэрэл. Нэг аяга нэмэхэд амархан.",
        image: img.wineTable,
        imageAlt: "Route 22-т дарсны шил, шинэ цэцэг, тоосгон ханатай ширээ",
        actionLabel: "Дарсны талаар асуух",
        occasion: "date-night",
      },
      {
        id: "private",
        index: "02",
        title: "Хувийн өрөө",
        body: "Хоёулаа ч, бүхэл ширээ ч болно. Төрсөн өдөр, ажлын орой, тайван уулзалт.",
        image: img.privateRoom,
        imageAlt: "Route 22-ийн урт ширээтэй хувийн хоолны өрөө",
        actionLabel: "Хувийн өрөө асуух",
        href: "/menu#catering",
      },
      {
        id: "terrace",
        index: "03",
        title: "Террас",
        body: "Цаг агаар сайхан үед Жуулчны гудамжны гадаа.",
        image: img.terrace,
        imageAlt: "Route 22-ийн гаднах террас бүрийд",
        actionLabel: "Террасын суудал асуух",
        seating: "terrace",
      },
    ] satisfies PathCard[],
  },

  private: {
    title: "Өрөөг зөвхөн танд?",
    body: "Төрсөн өдөр, багийн өдрийн хоол, бүтэн захиалга — хүсвэл дарсны үйлчилгээтэй.",
    note: "Огноо, хэдэн хүн гэдгээ хэлээрэй. Бид сул эсэхийг шалгаад хариулъя.",
    image: img.privateRoom,
    imageAlt: "Route 22-ийн урт ширээтэй хувийн хоолны өрөө",
    actionLabel: "Цугларалт ярих",
    actionHref: "/menu#catering",
  },

  events: {
    title: "Ирэхэд зохих оройнууд",
    description: "Амталгаа, тогоочийн ширээ, оройн аяга — захиалахдаа юу байгааг асуугаарай.",
    note: "Огноо солигддог — дараагийн оройг утсаар эсвэл зурвасаар лавлаарай.",
    items: [
      {
        id: "wine-tasting",
        dateLabel: "Ба · 8-р сарын 8",
        timeLabel: "19:00",
        title: "Дарсны амталгаа",
        body: "Цэсийг мэддэг хүнтэй богино амталгаа.",
        image: img.wineTable,
        imageAlt: "Амталгаанд бэлдсэн дарсны шил, цэцэгтэй ширээ",
        occasion: "date-night",
        actionLabel: "Суудал асуух",
      },
      {
        id: "chef-table",
        dateLabel: "Пү · 8-р сарын 14",
        timeLabel: "19:30",
        title: "Тогоочийн ширээ",
        body: "Гал тогооны дэргэдэх тогтсон орой. Суудал цөөн.",
        image: img.prawns,
        imageAlt: "Тогоочийн ширээний оройн сам хорхой, түрс",
        occasion: "celebration",
        actionLabel: "Суудал асуух",
      },
      {
        id: "late-lounge",
        dateLabel: "Бя · 8-р сарын 30",
        timeLabel: "21:00",
        title: "Оройн лаунж",
        body: "Хоолны дараа дахин нэг аяга уухаар ирээрэй.",
        image: img.wineLounge,
        imageAlt: "Оройн хоолны дараах дарсны лаунжийн суудал",
        occasion: "other",
        actionLabel: "Суудал асуух",
      },
    ] satisfies EventItem[],
  },

  quote: {
    eyebrow: "Зочдоос",
    caption: "Тоосго · дарс · яардаггүй ширээ",
    quote:
      "Дулаан тоосгон өрөө, сайхан дарс, удаан суулгадаг хоол — төлөвлөснөөсөө удаан суудаг газар.",
    attribution: "Зочдын сэтгэгдэл",
    context: "Trip.com · Tripadvisor",
    images: [
      {
        id: "dining-room",
        src: img.diningRoom,
        alt: "Тоосгон хана, зөөлөн гэрэл, дарсны тавиуртай Route 22-ийн хоолны өрөө",
      },
      {
        id: "long-table",
        src: img.longTable,
        alt: "Шинэ цэцэг, дарсны шил, тоосгон ханатай урт ширээ",
      },
      {
        id: "wine-lounge",
        src: img.wineLounge,
        alt: "Цагаан тоосго, унжлагатай гэрэл, шалнаас тааз хүртэлх дарсны лаунж",
      },
      {
        id: "prawns",
        src: img.prawns,
        alt: "Route 22-т түрстэй сам хорхой",
      },
      {
        id: "street",
        src: img.street,
        alt: "Жуулчны гудамж дахь Route 22-ийн тоосгон нүүр",
      },
    ],
  },

  reservation: {
    title: "Ширээ захиалъя",
    description:
      "Хүсэлт илгээгээд бид баталгаажуулна — эсвэл шууд залгаарай. 6 ба түүнээс дээш бол утас ихэвчлэн хурдан.",
  },

  visit: {
    title: "Бидэн дээр ирээрэй",
    description: "Жуулчны гудамж, Чингэлтэй — талбайгаас ойрхон.",
    image: img.street,
    imageAlt: "Жуулчны гудамж дахь Route 22-ийн тоосгон нүүр",
    verificationNote: "",
  },
};

export type HomeContent = typeof homeEn;

/** CMS-shaped locale documents. Shared media; copy per locale. */
export const homeContent: Record<"en" | "mn", HomeContent> = {
  en: homeEn,
  mn: homeMn,
};
