# Route 22 — Restaurant Website Demo

High-quality demo website for **Route 22 Restaurant & Wine Lounge** (Ulaanbaatar).

> Unofficial design concept for Route 22.

Built as a small monorepo: one restaurant app + one reusable Nuxt layer. Optimized for an owner walkthrough, not a multi-tenant SaaS.

## Local setup

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start Route 22 locally |
| `npm run build` | Production build |
| `npm run preview` | Preview production build |
| `npm run generate` | Static generate (if needed) |
| `npm run typecheck` | TypeScript check |

## Environment variables

Copy `apps/route-22/.env.example` to `apps/route-22/.env`:

| Variable | Purpose |
| --- | --- |
| `NUXT_PUBLIC_SITE_URL` | Canonical / OG URL |
| `NUXT_RESERVATION_PROVIDER` | `mock` (default), `email`, or `webhook` |
| `NUXT_RESERVATION_WEBHOOK_URL` | Webhook endpoint (placeholder) |
| `NUXT_RESERVATION_EMAIL_TO` | Email target (placeholder) |

The demo uses the **mock** provider. It does not send real emails.

## Folder structure

```text
restaurant/
├── apps/
│   └── route-22/                 # Brand app: content, theme, pages
├── layers/
│   └── restaurant-core/          # Shared UI, features, reservation API
├── package.json                  # npm workspaces root
└── README.md
```

## Branding

Route 22 tokens live in:

- `apps/route-22/app/assets/css/brand.css`
- `apps/route-22/app/app.config.ts`

Shared design tokens live in Tailwind `@theme`:

- `layers/restaurant-core/app/assets/css/main.css`

Creative direction: **Modern European dining**  
Tagline: *Modern European dining in central Ulaanbaatar.*

Stack: **Tailwind CSS v4.3** (`@tailwindcss/vite`), Plus Jakarta Sans (Spotify-like bold geometric sans), Motion for Vue. Components use Tailwind utilities only — no scoped CSS.

Homepage sections: Hero → Statement → Menu → Space → Reserve → Visit.

## Content management

Homepage copy, menu placeholders, gallery, and events are typed data files:

- `apps/route-22/content/home.ts`
- `apps/route-22/content/navigation.ts`

Placeholder menu items are explicitly marked. Do not present them as official.

## Reservation flow

1. Guest fills a 3-step request form.
2. Client validates with Zod.
3. `POST /api/reservations` validates again on the server.
4. Mock provider logs the request and returns success.

Success copy always means **request received**, never **table confirmed**.

Provider interface:

```ts
createReservation(input): Promise<ReservationResult>
```

Current providers:

- `mock` — active for demo
- `email` — placeholder
- `webhook` — placeholder

## How to add a second restaurant (later)

1. Create a new app under `apps/`.
2. Extend `layers/restaurant-core`.
3. Add brand CSS variables.
4. Add `app.config.ts` restaurant config.
5. Add content + images.
6. Compose homepage sections (reuse existing variants).
7. Configure reservation provider.
8. Add only genuine client-specific overrides.
9. Deploy the app independently.

## What remains mocked

- Reservation delivery (mock inbox / console)
- Menu items (labeled placeholders)
- Opening hours
- Some contact/map details pending verification
- Stock photography (Unsplash stand-ins)

## Known limitations

- No real-time table inventory
- No payments / QPay
- No admin CMS
- No Instagram embed
- Email/webhook providers are interfaces only

## Owner demo checklist

1. Land on hero — brand + terrace mood
2. Open mobile menu / Reserve CTA
3. Browse menu tabs (note placeholder labels)
4. Click **Reserve Terrace Seating** — seating prefilled
5. Click an event CTA — occasion prefilled
6. Submit reservation request
7. Confirm success says request received, not confirmed
8. Check Visit section + disclaimer in footer

## Deploy

Any Node host that runs Nuxt works (Node 20+ recommended):

```bash
npm install
npm run build -w @restaurant/route-22
node apps/route-22/.output/server/index.mjs
```

Or connect the `apps/route-22` app to Vercel / Cloudflare / Netlify with the workspace root set appropriately.
