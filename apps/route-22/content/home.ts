import type {
  EventItem,
  PathCard,
} from "../../../layers/restaurant-core/app/types/content";
import { pack } from "./media-pack";

/**
 * Homepage copy — premium, lively, effortless.
 * Day arc: brunch → drinks → evening together.
 * Demo media: Instagram CDN from route22_media_pack (posters + videos).
 *
 * Locale shape is CMS-ready: { en, mn }.
 */
const img = {
  hero: "/media/indoor.jpg",
  intro: "/media/intro-team.jpg",
  privateRoom: "/media/private-room.png",
  spritz: pack.goldenHourSpritz.poster,
  terrace: pack.terraceAllDay.poster,
  gatherer: pack.gathererBrunch.poster,
  brunchDate: pack.brunchDate.poster,
  inviteMom: pack.inviteMom.poster,
  girlsNight: pack.girlsNightImage.poster,
  girlsNightVideo: pack.girlsNightVideo.poster,
  dateNight1: pack.dateNight1.poster,
  dateNight2: pack.dateNight2.poster,
  dateNight3: pack.dateNight3.poster,
  dateNight4: pack.dateNight4.poster,
  location: pack.locationOpen.poster,
};

const vid = {
  spritz: pack.goldenHourSpritz.video,
  terrace: pack.terraceAllDay.video,
  gatherer: pack.gathererBrunch.video,
  brunchDate: pack.brunchDate.video,
  inviteMom: pack.inviteMom.video,
  girlsNight: pack.girlsNightVideo.video,
  location: pack.locationOpen.video,
};

/** Extra stills/clips per moment — hero stays on the card `image` / `video`. */
const pathGallery = {
  brunch: [
    {
      id: "brunch-date",
      src: img.brunchDate,
      alt: "Brunch date at Route 22",
      video: vid.brunchDate,
    },
    {
      id: "brunch-invite",
      src: img.inviteMom,
      alt: "Brunch table for family at Route 22",
      video: vid.inviteMom,
    },
  ],
  terrace: [
    {
      id: "terrace-day",
      src: img.terrace,
      alt: "Route 22 terrace in daylight",
      video: vid.terrace,
    },
    {
      id: "terrace-girls",
      src: img.girlsNight,
      alt: "Drinks with friends at Route 22",
    },
  ],
  dateNight: [
    {
      id: "date-2",
      src: img.dateNight2,
      alt: "Date night table details at Route 22",
    },
    {
      id: "date-3",
      src: img.dateNight3,
      alt: "Evening dining at Route 22",
    },
    {
      id: "date-4",
      src: img.dateNight4,
      alt: "Wine service at Route 22",
    },
  ],
  private: [
    {
      id: "private-indoor",
      src: img.hero,
      alt: "Indoor dining room at Route 22",
    },
    {
      id: "private-evening",
      src: img.girlsNightVideo,
      alt: "Private evening energy at Route 22",
      video: vid.girlsNight,
    },
  ],
} as const;

const homeEn = {
  hero: {
    headline: "Come for dinner. Stay for the wine.",
    tagline: "Tourist Street, Ulaanbaatar — since 2017",
    image: img.terrace,
    imageAlt: "Route 22 terrace and dining",
    video: vid.terrace,
    primaryLabel: "Book a table",
    secondaryLabel: "See the menu",
    secondaryHref: "/menu",
  },

  statement: {
    title: "An urban social table.",
    body: "Come for brunch with friends, stay for drinks on the terrace, or settle in for date night. Route 22 is built for the hours you actually want to spend together.",
    image: img.intro,
    imageAlt: "Route 22 team outside the restaurant",
  },

  paths: {
    title: "Choose your moment",
    description:
      "Brunch, drinks, date night, or a private gathering — pick how you want the day to go.",
    eyebrow: "Moments",
    cards: [
      {
        id: "brunch",
        index: "01",
        title: "Brunch together",
        body: "Weekend plates, coffee, and an easy table for two — or the whole group.",
        image: img.gatherer,
        imageAlt: "Gatherer brunch bowl at Route 22",
        video: vid.gatherer,
        gallery: [...pathGallery.brunch],
        actionLabel: "Book brunch",
        occasion: "other",
        seating: "no-preference",
      },
      {
        id: "terrace-drinks",
        index: "02",
        title: "Terrace drinks",
        body: "Wine, Spritz, and open-air seats when the weather’s good. Best seats go early.",
        image: img.spritz,
        imageAlt: "Aperol Spritz on the Route 22 terrace",
        video: vid.spritz,
        gallery: [...pathGallery.terrace],
        actionLabel: "Ask for terrace",
        occasion: "other",
        seating: "terrace",
      },
      {
        id: "date-night",
        index: "03",
        title: "Date night",
        body: "Soft light, a long wine list, and a table you don’t rush.",
        image: img.dateNight1,
        imageAlt: "Date night table at Route 22",
        gallery: [...pathGallery.dateNight],
        actionLabel: "Book date night",
        occasion: "date-night",
      },
      {
        id: "private",
        index: "04",
        title: "Private gathering",
        body: "Birthdays, work dinners, intimate takeovers — the room to yourselves.",
        image: img.privateRoom,
        imageAlt: "Private dining room with a long set table at Route 22",
        gallery: [...pathGallery.private],
        actionLabel: "Plan a gathering",
        href: "/menu#catering",
        occasion: "private",
      },
    ] satisfies PathCard[],
  },

  space: {
    title: "Terrace & room",
    description:
      "All-day dining outdoors when the weather’s good — then warm brick and wine when the lights come on.",
    indoor: {
      title: "Inside",
      body: "Brick, soft light, and tables made for lingering. Wine lounge energy without the stiff dress code.",
      image: img.hero,
      imageAlt: "Route 22 dining room with exposed brick and loft lighting",
    },
    terrace: {
      title: "Outside",
      body: "Tourist Street air, afternoon pours, and a good excuse to stay one more round.",
      image: "/media/terrace.jpg",
      imageAlt: "Route 22 exterior terrace at dusk",
    },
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
    title: "Worth coming for",
    description:
      "Tastings, chef’s table, late pours — ask what’s on when you book.",
    note: "Dates change — call or message us for what’s next.",
    items: [
      {
        id: "wine-tasting",
        dateLabel: "Fri · Aug 8",
        timeLabel: "7:00 PM",
        title: "Wine tasting",
        body: "A short flight with someone who knows the list.",
        image: img.dateNight1,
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
        image: img.gatherer,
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
        image: img.spritz,
        imageAlt: "Wine lounge seating under loft light after dinner",
        occasion: "other",
        actionLabel: "Ask for seats",
      },
    ] satisfies EventItem[],
  },

  philosophy: {
    eyebrow: "Featured by Unread Today · 2018",
    headline: "More than dinner.",
    quote: "We don’t just sell people food and wine — we sell hospitality.",
    attribution: "N. Bolormaa",
    role: "Founder, Route 22",
    body: "Route 22 was built for quality food in a setting that feels warm, relaxed, and personal — cosy gourmet dining, without the stiffness of traditional fine dining.",
    origins: [
      {
        label: "22",
        body: "A number rooted in place — from the historic Гутлын 22 building where the idea began.",
      },
      {
        label: "ROUTE",
        body: "A direction of our own — the path we chose for how dining should feel.",
      },
    ],
    facts: [
      { label: "Since 2017" },
      { label: "Historic 22 origin" },
      { label: "Cosy gourmet" },
    ],
  },

  quote: {
    eyebrow: "From the table",
    caption: "People · terrace · one more round",
    quote:
      "The kind of place you book for brunch and somehow still end up at for drinks — good food, better company, hard to leave.",
    attribution: "The Route feeling",
    context: "Inspired by guest nights & Instagram moments",
    images: [
      {
        id: "date-night-1",
        src: img.dateNight1,
        alt: "Date night at Route 22",
      },
      {
        id: "date-night-2",
        src: img.dateNight2,
        alt: "Date night table details at Route 22",
      },
      {
        id: "girls-night",
        src: img.girlsNight,
        alt: "Girls night out at Route 22",
      },
      {
        id: "date-night-3",
        src: img.dateNight3,
        alt: "Evening dining at Route 22",
      },
      {
        id: "date-night-4",
        src: img.dateNight4,
        alt: "Wine service at Route 22",
      },
    ],
  },

  reservation: {
    title: "Reserve a table",
    description:
      "Brunch, terrace, date night, or private — send a request and we’ll confirm. For 6 or more, calling is usually faster.",
  },

  visit: {
    title: "Come find us",
    description:
      "Tourist Street, Chingeltei — two minutes from Sukhbaatar Square.",
    image: img.location,
    imageAlt: "Route 22 near Sukhbaatar Square",
    video: vid.location,
    verificationNote: "",
  },
};

const homeMn = {
  hero: {
    headline: "Оройн хоолоор ирээд, дарсаа ууж суу.",
    tagline: "Жуулчны гудамж, Улаанбаатар — 2017 оноос",
    image: img.terrace,
    imageAlt: "Route 22-ийн террас, хоолны өрөө",
    video: vid.terrace,
    primaryLabel: "Ширээ захиалах",
    secondaryLabel: "Цэс харах",
    secondaryHref: "/menu",
  },

  statement: {
    title: "Хотын нийгмийн ширээ.",
    body: "Найзуудтайгаа бранч, террас дээр уух, эсвэл болзооны орой — Route 22 бол хамтдаа өнгөрөөх цагт зориулагдсан.",
    image: img.intro,
    imageAlt: "Route 22-ийн баг рестораны гадаа",
  },

  paths: {
    title: "Мөчөө сонго",
    description:
      "Бранч, уух, болзоо, эсвэл хувийн цугларалт — өдөр яаж өнгөрөхийг өөрөө сонго.",
    eyebrow: "Мөчүүд",
    cards: [
      {
        id: "brunch",
        index: "01",
        title: "Бранч хамтдаа",
        body: "Амралтын өдрийн хоол, кофе, хоёр хүнд ч, бүхэл бүлэгт ч амархан ширээ.",
        image: img.gatherer,
        imageAlt: "Route 22-ийн Gatherer бранч аяга",
        video: vid.gatherer,
        gallery: [...pathGallery.brunch],
        actionLabel: "Бранч захиалах",
        occasion: "other",
        seating: "no-preference",
      },
      {
        id: "terrace-drinks",
        index: "02",
        title: "Террас дээр уух",
        body: "Дарс, Spritz, гадаа суудал — цаг агаар сайхан үед. Сайхан суудал эрт дуусна.",
        image: img.spritz,
        imageAlt: "Route 22 террас дээрх Spritz",
        video: vid.spritz,
        gallery: [...pathGallery.terrace],
        actionLabel: "Террас асуух",
        occasion: "other",
        seating: "terrace",
      },
      {
        id: "date-night",
        index: "03",
        title: "Болзооны орой",
        body: "Зөөлөн гэрэл, урт дарсны цэс, яарахгүй ширээ.",
        image: img.dateNight1,
        imageAlt: "Route 22-ийн болзооны ширээ",
        gallery: [...pathGallery.dateNight],
        actionLabel: "Болзоо захиалах",
        occasion: "date-night",
      },
      {
        id: "private",
        index: "04",
        title: "Хувийн цугларалт",
        body: "Төрсөн өдөр, ажлын орой, дотно уулзалт — өрөө зөвхөн танд.",
        image: img.privateRoom,
        imageAlt: "Route 22-ийн урт ширээтэй хувийн хоолны өрөө",
        gallery: [...pathGallery.private],
        actionLabel: "Цугларалт ярих",
        href: "/menu#catering",
        occasion: "private",
      },
    ] satisfies PathCard[],
  },

  space: {
    title: "Террас & өрөө",
    description:
      "Цаг агаар сайхан үед гадаа өдөржин — гэрэл асахад дулаан тоосго, дарс.",
    indoor: {
      title: "Дотор",
      body: "Тоосго, зөөлөн гэрэл, удаан суух ширээ. Дарсны лаунжийн уур амьсгал — хатуу дүрэмгүй.",
      image: img.hero,
      imageAlt: "Тоосгон хана, зөөлөн гэрэлтэй Route 22-ийн хоолны өрөө",
    },
    terrace: {
      title: "Гадаа",
      body: "Жуулчны гудамжны агаар, өдрийн аяга, дахин нэг удаа суух шалтгаан.",
      image: "/media/terrace.jpg",
      imageAlt: "Route 22-ийн гаднах террас бүрийд",
    },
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
    description:
      "Амталгаа, тогоочийн ширээ, оройн аяга — захиалахдаа юу байгааг асуугаарай.",
    note: "Огноо солигддог — дараагийн оройг утсаар эсвэл зурвасаар лавлаарай.",
    items: [
      {
        id: "wine-tasting",
        dateLabel: "Ба · 8-р сарын 8",
        timeLabel: "19:00",
        title: "Дарсны амталгаа",
        body: "Цэсийг мэддэг хүнтэй богино амталгаа.",
        image: img.dateNight1,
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
        image: img.gatherer,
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
        image: img.spritz,
        imageAlt: "Оройн хоолны дараах дарсны лаунжийн суудал",
        occasion: "other",
        actionLabel: "Суудал асуух",
      },
    ] satisfies EventItem[],
  },

  philosophy: {
    eyebrow: "Unread Today-д онцолсон · 2018",
    headline: "Зөвхөн оройн хоол биш.",
    quote: "Бид хүмүүст дан ганц хоол, дарс зарах биш, үйлчилгээ зарж байгаа.",
    attribution: "Н. Болормаа",
    role: "Үүсгэн байгуулагч, Route 22",
    body: "Route 22 бол чанартай хоолыг дулаан, тайван, хувийн мэдрэмжтэй орчинд авчрах гэсэн санаа — албан ёсны fine dining-ийн хатуу хэв маяггүй, cozy gourmet.",
    origins: [
      {
        label: "22",
        body: "Газрын түүхтэй холбоотой тоо — санаа төрсөн түүхэн Гутлын 22 байшингаас.",
      },
      {
        label: "ROUTE",
        body: "Өөрсдийн чиглэл — хоолны газрыг хэрхэн мэдрүүлэх ёстой вэ гэдэг замыг бид сонгосон.",
      },
    ],
    facts: [
      { label: "2017 оноос" },
      { label: "Түүхэн 22 гарал" },
      { label: "Cozy gourmet" },
    ],
  },

  quote: {
    eyebrow: "Ширээнээс",
    caption: "Хүмүүс · террас · дахин нэг аяга",
    quote:
      "Бранчаар захиалчихаад уухаар суугаад байдаг газар — сайхан хоол, илүү сайхан компани, явахад хэцүү.",
    attribution: "Route-ийн мэдрэмж",
    context: "Зочдын орой болон Instagram мөчүүдээс",
    images: [
      {
        id: "date-night-1",
        src: img.dateNight1,
        alt: "Route 22-ийн болзооны орой",
      },
      {
        id: "date-night-2",
        src: img.dateNight2,
        alt: "Route 22-ийн болзооны ширээ",
      },
      {
        id: "girls-night",
        src: img.girlsNight,
        alt: "Route 22-ийн охидын орой",
      },
      {
        id: "date-night-3",
        src: img.dateNight3,
        alt: "Route 22-ийн оройн хоол",
      },
      {
        id: "date-night-4",
        src: img.dateNight4,
        alt: "Route 22-ийн дарсны үйлчилгээ",
      },
    ],
  },

  reservation: {
    title: "Ширээ захиалъя",
    description:
      "Бранч, террас, болзоо, эсвэл хувийн — хүсэлт илгээгээд бид баталгаажуулна. 6 ба түүнээс дээш бол утас ихэвчлэн хурдан.",
  },

  visit: {
    title: "Бидэн дээр ирээрэй",
    description:
      "Жуулчны гудамж, Чингэлтэй — Сүхбаатарын талбайгаас хоёр минут.",
    image: img.location,
    imageAlt: "Сүхбаатарын талбай орчим дахь Route 22",
    video: vid.location,
    verificationNote: "",
  },
};

export type HomeContent = typeof homeEn;

/** CMS-shaped locale documents. Shared media; copy per locale. */
export const homeContent: Record<"en" | "mn", HomeContent> = {
  en: homeEn,
  mn: homeMn,
};
