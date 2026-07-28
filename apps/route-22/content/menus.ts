import type { MenuBoard } from '../../../layers/restaurant-core/app/types/menu'

/**
 * Route 22 menus — dinner (à la carte), brunch, lunch sets.
 * Photos are remote Facebook CDN links (demo — confirm licensing before launch).
 */
const img = {
  dinner: [
    {
      src: 'https://scontent.fuln6-2.fna.fbcdn.net/v/t1.6435-9/69541675_512493126151052_7435110283737038848_n.jpg?stp=dst-jpg_tt6&cstp=mx1837x1225&ctp=s1837x1225&_nc_cat=110&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=hPEuulRnQYIQ7kNvwHxksVC&_nc_oc=AdrcmWztJBQKEskrai804B5K_ceEPw7GAzgQ1VQtO0wOi18wedRwSx0X3TQDFCyRULvdbDSd8nAdmYkVn2fHnRZ4&_nc_zt=23&_nc_ht=scontent.fuln6-2.fna&_nc_gid=0wzaI6GXQAolw-MjDtd39A&_nc_ss=7b2a8&oh=00_AQDOSoHl3xLqAslAPxnMYMg8sbmVj__JXjQZ9UPYgP4PuA&oe=6A8DA539',
      alt: 'À la carte pasta plates with red wine at Route 22',
    },
    {
      src: 'https://scontent.fuln6-3.fna.fbcdn.net/v/t1.6435-9/70625011_512491862817845_7983497218533359616_n.jpg?stp=dst-jpg_tt6&cstp=mx1837x1225&ctp=s1837x1225&_nc_cat=105&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=bWZ9Dh5TEQUQ7kNvwG77uGi&_nc_oc=AdppUuMsGXhkunA8YPry2z-ipqn8jUsxq9fPHujLgH-SZ-qlNpHrrT_pqWeXxk5jH_XpZL6dEN9Vo0re2Wlg0Tps&_nc_zt=23&_nc_ht=scontent.fuln6-3.fna&_nc_gid=JpV1Z0Hxa7eiH-DIPbgp6A&_nc_ss=7b2a8&oh=00_AQDvGtu1flsknb7U5C5VcmivdFO4JZxp25ZdaTWpFp938A&oe=6A8D90F9',
      alt: 'Seafood pesto pasta with salmon, shrimp, and mussels',
    },
    {
      src: 'https://scontent.fuln6-1.fna.fbcdn.net/v/t1.6435-9/70649592_512492029484495_3127613039126249472_n.jpg?stp=dst-jpg_tt6&cstp=mx1837x1225&ctp=s1837x1225&_nc_cat=101&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=W1I0YM1yw2EQ7kNvwGRn74j&_nc_oc=Ado3ENUawhx3dg27__0UzBK8OVudHXeK3BFL5ul-A7Yz4IgpjYxF7E0xZETLR-bJ3gJVR-JPIyoLrOIA0fj3sr6_&_nc_zt=23&_nc_ht=scontent.fuln6-1.fna&_nc_gid=GVrn08Jz4rhkpYF-M6baKg&_nc_ss=7b2a8&oh=00_AQAL-B78HefJeP22rKj3UP-ZdSgO-lo4FyC-Rs9WSfo7XQ&oe=6A8D9539',
      alt: 'Pasta with roasted tomatoes and a side of meat sauce',
    },
  ],
  brunch: [
    {
      src: 'https://scontent.fuln6-2.fna.fbcdn.net/v/t1.6435-9/70802909_513770022690029_1426670337663172608_n.jpg?stp=dst-jpg_tt6&cstp=mx1837x1225&ctp=s1837x1225&_nc_cat=108&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=mJ8J-yAM3QoQ7kNvwEWALrx&_nc_oc=AdoHS7sVSyX1uRXWLo1j5xG1pOoGgfEmA_W2n_-D3MSrqax6jAIlzfNzbgcsx9Nsa3VVeCGqvFpaHb3zEvOXsa4w&_nc_zt=23&_nc_ht=scontent.fuln6-2.fna&_nc_gid=Nuof60DTdivs8eVqdTO8XQ&_nc_ss=7b2a8&oh=00_AQCj-dgAafw-PFWCIwPk99NCLQKkNSYjAxKWw_4kBB0g9A&oe=6A8DA12E',
      alt: 'Brunch spread with breakfast plates, burger, and coffee',
    },
    {
      src: 'https://scontent.fuln6-3.fna.fbcdn.net/v/t1.6435-9/71693005_513770049356693_1149665154892300288_n.jpg?stp=dst-jpg_tt6&cstp=mx1837x1225&ctp=s1837x1225&_nc_cat=103&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=-yg25Esu288Q7kNvwFnA4pV&_nc_oc=Ado1Th7dUC4kJFHibNgxr18etzd54uybZPXgVIbBYiklkp0c7Xc4qBabUh2SFmu0OPrV2nHvJag9p9guNu8rsy0j&_nc_zt=23&_nc_ht=scontent.fuln6-3.fna&_nc_gid=LpHeBXdaprJykDjYSWk01g&_nc_ss=7b2a8&oh=00_AQCujMoC1r5uXjx87ypIDaqHFgCuEsR1qEmvQsN8Y1n9-A&oe=6A8DA416',
      alt: 'Brunch table with pancakes, smoothie bowl, avocado toast, and full English',
    },
    {
      src: 'https://scontent.fuln6-3.fna.fbcdn.net/v/t1.6435-9/70787204_513769966023368_404335754618077184_n.jpg?stp=dst-jpg_tt6&cstp=mx1837x1225&ctp=s1837x1225&_nc_cat=105&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=Xdd7AXbhQsMQ7kNvwEMhOX1&_nc_oc=Adr2E7daLzx52udPLWpBfCYzRl1zUQ6W-eS3VEABBatqPnB1-hJq97mRDBstdNN1HUbXtlgivSWZYLdmnbzI3tgb&_nc_zt=23&_nc_ht=scontent.fuln6-3.fna&_nc_gid=rPkolEV1A831a2prVahNpg&_nc_ss=7b2a8&oh=00_AQAJoQoHYGM8vAUP8WZjUqAp20Ue8RvDvqeWlOK6womgeA&oe=6A8D873C',
      alt: 'Breakfast burger with egg, bacon, and potato wedges',
    },
  ],
  lunch: [
    {
      src: 'https://scontent.fuln6-2.fna.fbcdn.net/v/t1.6435-9/67426792_482134549186910_3678894532771971072_n.jpg?stp=dst-jpg_tt6&cstp=mx960x640&ctp=s960x640&_nc_cat=111&ccb=1-7&_nc_sid=f727a1&_nc_ohc=aVcyo1or1TEQ7kNvwGjjhhj&_nc_oc=AdoxNV7g0KS_-rDXC7mKQto4UJjTvlKd-i6qm9Up5y_f8NCacbKLE2E3FWdsDpVCIgY4Dx1KSKMGdvE1UwIbGSNi&_nc_zt=23&_nc_ht=scontent.fuln6-2.fna&_nc_gid=kPxXXUJzsGpJ52K07h_B3Q&_nc_ss=7b2a8&oh=00_AQAM35IO-Cu13tNYSIP4L1-DY4nEw-uzYXS3wKEhPoFaWA&oe=6A8D7906',
      alt: 'Lunch special plate with sliced meat, rice, and salad',
    },
    {
      src: 'https://scontent.fuln6-3.fna.fbcdn.net/v/t1.6435-9/67539746_482783895788642_5483702475598856192_n.jpg?stp=dst-jpg_tt6&cstp=mx1952x1449&ctp=s1952x1449&_nc_cat=109&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=NCA7zX-qPcUQ7kNvwG0iUKu&_nc_oc=Adq1VJZkg5vcYTk25nnFmYXQAHIC45xMXh9lgpXC2DOpZ45lNhR2TEJGI0PdIEUIJckum30XUyQJKnK8MLjbYnQh&_nc_zt=23&_nc_ht=scontent.fuln6-3.fna&_nc_gid=6RMnLhMzx2_-IuUYeY3uIg&_nc_ss=7b2a8&oh=00_AQBgGsXXIgVyOBIzBPQ2RD2EnRBBxaFpqu0-te_IqzZemQ&oe=6A8D9543',
      alt: 'Lunch set with beef stew, soup, bread, and soft drink',
    },
    {
      src: 'https://scontent.fuln6-3.fna.fbcdn.net/v/t1.6435-9/67536234_482783995788632_9004870076796502016_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1492&ctp=s2048x1492&_nc_cat=103&ccb=1-7&_nc_sid=cf85f3&_nc_ohc=b8nx1bfm9GMQ7kNvwGCMwuA&_nc_oc=AdpPDRPj5pCQZf1zPRPeFgttqICwQ7kXd_pR5IN8V7IJDXdmim-0Xzj9fawX1zv91170Tjpd47uK4Ri_-EJ0SXiG&_nc_zt=23&_nc_ht=scontent.fuln6-3.fna&_nc_gid=hCcJYp1E0g8_b0KCnvgJAw&_nc_ss=7b2a8&oh=00_AQAN-be5KSyICuCUyEZYApKCt-PXPlhZ253VUdIJwMRgng&oe=6A8D8944',
      alt: 'Lunch set with grilled fish, fried rice, salad, and cola',
    },
  ],
} as const

export const menusContent = {
  title: 'Menus',
  description:
    'Dinner à la carte, weekend brunch, and lunch sets — dishes guests name most often.',
  placeholderNote:
    'Guest favorites from public reviews and menu photos. Ask the team for today’s menu and pricing.',

  /**
   * Homepage teaser — bilingual now; full boards stay EN until CMS.
   * CMS-shaped: { en, mn }.
   */
  teaser: {
    en: {
      title: "Hungry? Start here.",
      description: "Dinner, brunch, and lunch — the dishes people ask for most.",
      ctaLabel: "See all menus",
      ctaHref: "/menu",
      cards: [
        {
          id: "dinner",
          label: "Dinner",
          caption: "Duck, lamb, pasta, wine",
          href: "/menu?board=dinner",
          image: img.dinner[0]!.src,
          imageAlt: img.dinner[0]!.alt,
        },
        {
          id: "brunch",
          label: "Brunch",
          caption: "Weekend plates and coffee",
          href: "/menu?board=brunch",
          image: img.brunch[1]!.src,
          imageAlt: img.brunch[1]!.alt,
        },
        {
          id: "lunch",
          label: "Lunch",
          caption: "Set menus for the day",
          href: "/menu?board=lunch",
          image: img.lunch[1]!.src,
          imageAlt: img.lunch[1]!.alt,
        },
      ],
    },
    mn: {
      title: "Өлсөж байна уу? Эндээс эхлэ.",
      description: "Оройн хоол, бранч, өдрийн хоол — хүмүүс их асуудаг хоолнууд.",
      ctaLabel: "Бүх цэс харах",
      ctaHref: "/menu",
      cards: [
        {
          id: "dinner",
          label: "Оройн хоол",
          caption: "Нугас, хурга, гоймон, дарс",
          href: "/menu?board=dinner",
          image: img.dinner[0]!.src,
          imageAlt: img.dinner[0]!.alt,
        },
        {
          id: "brunch",
          label: "Бранч",
          caption: "Амралтын өдрийн хоол, кофе",
          href: "/menu?board=brunch",
          image: img.brunch[1]!.src,
          imageAlt: img.brunch[1]!.alt,
        },
        {
          id: "lunch",
          label: "Өдрийн хоол",
          caption: "Өдрийн сэт цэс",
          href: "/menu?board=lunch",
          image: img.lunch[1]!.src,
          imageAlt: img.lunch[1]!.alt,
        },
      ],
    },
  },

  boards: [
    {
      id: 'dinner',
      label: 'Dinner',
      description:
        'European-fusion plates and wine — the dishes travelers mention most.',
      images: [...img.dinner],
      signatures: [
        {
          id: 'sig-tagliatelle',
          name: 'Tagliatelle mushroom pasta',
          description: 'Named often across guest reviews.',
          image: img.dinner[0]!.src,
          imageAlt: img.dinner[0]!.alt,
        },
        {
          id: 'sig-seafood',
          name: 'Seafood pesto pasta',
          description: 'Salmon, shrimp, mussels — shown on public menu photos.',
          image: img.dinner[1]!.src,
          imageAlt: img.dinner[1]!.alt,
        },
        {
          id: 'sig-salmon',
          name: 'Grilled salmon',
          description: 'A frequent traveler pick.',
          image: img.dinner[2]!.src,
          imageAlt: img.dinner[2]!.alt,
        },
      ],
      categories: [
        {
          id: 'starters',
          label: 'Starters',
          items: [
            {
              id: 's1',
              name: 'Ginger soup',
              description: 'Hot and ginger-forward — a repeated guest favorite.',
              category: 'starters',
              placeholder: true,
            },
            {
              id: 's2',
              name: 'Pumpkin soup',
              description: 'Mentioned in traveler notes.',
              category: 'starters',
              placeholder: true,
            },
            {
              id: 's3',
              name: 'Charcuterie',
              description: 'Share plate noted with wine service.',
              category: 'starters',
              placeholder: true,
            },
          ],
        },
        {
          id: 'mains',
          label: 'Mains',
          items: [
            {
              id: 'm1',
              name: 'Tagliatelle mushroom pasta',
              description: 'One of the most-named pastas in guest reviews.',
              category: 'mains',
              placeholder: true,
            },
            {
              id: 'm2',
              name: 'Duck breast',
              description: 'Repeated dinner recommendation.',
              category: 'mains',
              placeholder: true,
            },
            {
              id: 'm3',
              name: 'Lamb chops',
              description: 'Another dish guests call out by name.',
              category: 'mains',
              placeholder: true,
            },
            {
              id: 'm4',
              name: 'Grilled salmon',
              description: 'Often paired with vegetables in reviews.',
              category: 'mains',
              placeholder: true,
            },
            {
              id: 'm5',
              name: 'Seafood pesto pasta',
              description: 'Salmon, shrimp, and mussels — from menu photos.',
              category: 'mains',
              placeholder: true,
            },
            {
              id: 'm6',
              name: 'Teriyaki chicken',
              description: 'Shown with wild rice and vegetables on menu photos.',
              category: 'mains',
              placeholder: true,
            },
          ],
        },
        {
          id: 'salads-dessert',
          label: 'Salads & dessert',
          items: [
            {
              id: 'sd1',
              name: 'Superfood salad',
              description: 'Named on Tripadvisor guest notes.',
              category: 'salads-dessert',
              placeholder: true,
            },
            {
              id: 'sd2',
              name: 'Layered green tea cake',
              description: 'House dessert guests mention — berries in reviews.',
              category: 'salads-dessert',
              placeholder: true,
            },
          ],
        },
        {
          id: 'wine',
          label: 'Wine',
          items: [
            {
              id: 'w1',
              name: 'Wine list — 150+ labels',
              description:
                'France, Italy, Spain, Germany, and the United States. Ask the wine team for a pour.',
              category: 'wine',
              placeholder: true,
            },
            {
              id: 'w2',
              name: 'DaVinci Sangiovese',
              description: 'Named in a public traveler review.',
              category: 'wine',
              placeholder: true,
            },
          ],
        },
      ],
    },
    {
      id: 'brunch',
      label: 'Brunch',
      description: 'Weekend daytime plates — coffee, eggs, and terrace when in season.',
      note: 'Brunch hours vary — confirm when you reserve.',
      images: [...img.brunch],
      signatures: [
        {
          id: 'sig-spread',
          name: 'Brunch spread',
          description: 'Plates for the table.',
          image: img.brunch[0]!.src,
          imageAlt: img.brunch[0]!.alt,
        },
        {
          id: 'sig-sweet',
          name: 'Pancakes & bowls',
          description: 'From weekend brunch photos.',
          image: img.brunch[1]!.src,
          imageAlt: img.brunch[1]!.alt,
        },
        {
          id: 'sig-burger',
          name: 'Breakfast burger',
          description: 'Egg, bacon, wedges — from menu photos.',
          image: img.brunch[2]!.src,
          imageAlt: img.brunch[2]!.alt,
        },
      ],
      categories: [
        {
          id: 'brunch-plates',
          label: 'Plates',
          items: [
            {
              id: 'b1',
              name: 'Full breakfast plate',
              description: 'Eggs, bacon, sausage, and potatoes — from brunch photos.',
              category: 'brunch-plates',
              placeholder: true,
            },
            {
              id: 'b2',
              name: 'Breakfast burger',
              description: 'Egg, bacon, and wedges on a sesame bun.',
              category: 'brunch-plates',
              placeholder: true,
            },
            {
              id: 'b3',
              name: 'Pancake stack',
              description: 'Berries, cream, and syrup — from brunch photos.',
              category: 'brunch-plates',
              placeholder: true,
            },
            {
              id: 'b4',
              name: 'Avocado toast',
              description: 'Seeded toast with egg or bacon — from brunch photos.',
              category: 'brunch-plates',
              placeholder: true,
            },
            {
              id: 'b5',
              name: 'Smoothie bowl',
              description: 'Fruit-topped bowl from the brunch spread.',
              category: 'brunch-plates',
              placeholder: true,
            },
          ],
        },
        {
          id: 'brunch-drinks',
          label: 'Drinks',
          items: [
            {
              id: 'bd1',
              name: 'Coffee & latte',
              description: 'Espresso drinks with brunch service.',
              category: 'brunch-drinks',
              placeholder: true,
            },
            {
              id: 'bd2',
              name: 'Fresh juice / smoothie',
              description: 'Daytime cold drinks from brunch photos.',
              category: 'brunch-drinks',
              placeholder: true,
            },
            {
              id: 'bd3',
              name: 'Sparkling / brunch wine',
              description: 'Ask the wine team for daytime pours.',
              category: 'brunch-drinks',
              placeholder: true,
            },
          ],
        },
      ],
    },
    {
      id: 'lunch',
      label: 'Lunch',
      description: 'Set lunches — main, sides, and drink. Faster daytime dining.',
      note: 'Sets change — confirm today’s options when you visit or call.',
      images: [...img.lunch],
      signatures: [
        {
          id: 'sig-roast',
          name: 'Roast plate set',
          description: 'Main, rice, salad, bread — from lunch photos.',
          image: img.lunch[0]!.src,
          imageAlt: img.lunch[0]!.alt,
        },
        {
          id: 'sig-stew',
          name: 'Beef stew set',
          description: 'With soup and soft drink — from lunch photos.',
          image: img.lunch[1]!.src,
          imageAlt: img.lunch[1]!.alt,
        },
        {
          id: 'sig-fish',
          name: 'Grilled fish set',
          description: 'Fried rice, salad, drink — from lunch photos.',
          image: img.lunch[2]!.src,
          imageAlt: img.lunch[2]!.alt,
        },
      ],
      categories: [
        {
          id: 'lunch-sets',
          label: 'Sets',
          items: [
            {
              id: 'l1',
              name: 'Roast plate set',
              description: 'Sliced roast with rice, vegetables, salad, and bread.',
              category: 'lunch-sets',
              placeholder: true,
            },
            {
              id: 'l2',
              name: 'Beef stew set',
              description: 'Beef stew with soup, bread, and soft drink.',
              category: 'lunch-sets',
              placeholder: true,
            },
            {
              id: 'l3',
              name: 'Grilled fish set',
              description: 'White fish with fried rice, salad, and drink.',
              category: 'lunch-sets',
              placeholder: true,
            },
          ],
        },
      ],
    },
  ] satisfies MenuBoard[],
}
