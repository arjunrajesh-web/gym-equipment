# UNI sports — home of Toorx fitness equipment

A full-stack e-commerce site for UNI sports, selling and promoting **Toorx** gym and fitness equipment: catalog, product pages, cart, checkout with a swappable payment provider, customer accounts, order tracking, a consultation service and an admin panel.

**Stack:** Next.js 16 (App Router, Server Actions) · TypeScript · Tailwind CSS v4 · Prisma (SQLite locally, PostgreSQL in production) · Auth.js v5 · Zustand · Framer Motion · Stripe (optional).

## Run it locally

```bash
npm install
npx prisma migrate dev     # creates prisma/dev.db and seeds it
npm run dev                # http://localhost:3000
```

`.env` is pre-filled for local use. Copy `.env.example` for other environments.

| Account  | Email              | Password    |
| -------- | ------------------ | ----------- |
| Admin    | `admin@unisports.test` | `Admin123!` |
| Customer | `demo@unisports.test`  | `Demo1234!` |

Demo tracking lookup: order `UNI-DEMO01`, email `demo@unisports.test`.

Reset the catalog and demo data at any time with `npm run db:seed`.

## What's where

| Area | Path |
| --- | --- |
| Brand name, logos, featured brand (Toorx), nav, contact, shipping & tax rules | `src/config/site.ts` |
| Logo files (transparent PNG) | `public/brand/` |
| Hero / marketing photography | `src/config/media.ts` |
| Design tokens (black + red colours, type scale, radii) | `src/app/globals.css` |
| Seed catalog (products, categories, photos) | `prisma/seed.ts` |
| Storefront pages | `src/app/(store)/…` |
| Admin panel | `src/app/admin/…` |
| Server actions (checkout, cart, auth, admin) | `src/app/actions/…` |
| Payment adapters | `src/lib/payments/…` |

## Enquiry mode (current setting)

`enquiryMode: true` in `src/config/site.ts` turns the store into a catalogue with enquiries:

- Prices are hidden on listings, product pages, search and SEO data. Price filters and price sorting are disabled.
- Product pages show an **enquiry form** (name, phone, email, city, quantity, message) instead of Add to cart.
- Enquiries appear in **Admin → Enquiries** with the product and quantity. Mark them Contacted / Quoted / Closed.
- Cart, checkout and payment pages return 404, and their server actions refuse to run.

Set `enquiryMode: false` to sell online again with prices, cart, checkout and payments as described below.
The site sends no emails, so check Admin → Enquiries regularly (or add email notifications before launch).

## Payments

Checkout only talks to the `PaymentProvider` interface (`src/lib/payments/types.ts`), so the final provider can be chosen later.

- **`PAYMENT_PROVIDER=mock`** (default): a built-in test payment page with "succeed" and "decline" buttons. No keys needed. No money moves.
- **`PAYMENT_PROVIDER=stripe`**: hosted Stripe Checkout (cards, Apple Pay, Google Pay; card data never touches this server). Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`, then point a Stripe webhook at `/api/webhooks/payments` (events: `checkout.session.completed`, `checkout.session.async_payment_succeeded`, `checkout.session.async_payment_failed`). Locally: `stripe listen --forward-to localhost:3000/api/webhooks/payments`.
- **Razorpay / PayPal / others:** add an adapter beside `stripe.ts` and register it in `src/lib/payments/index.ts`.

Prices are always recalculated on the server from the database. The browser only sends product IDs and quantities. Orders are marked paid exactly once (idempotent), which decrements stock and adds a timeline event.

## Order lifecycle

`PENDING → PAID → PROCESSING → SHIPPED → OUT_FOR_DELIVERY → DELIVERED` (or `CANCELLED`, which returns stock for paid orders).
Admins update status, carrier and tracking number in **Admin → Orders**. Customers see the timeline in **Account → Orders**. Guests see it at `/track` using their order number and email.

## Before going live

- Switch `prisma/schema.prisma` to `provider = "postgresql"`, set `DATABASE_URL`, and run `npx prisma migrate deploy`.
- Set a strong `AUTH_SECRET` (`npx auth secret`) and `NEXT_PUBLIC_SITE_URL`.
- Choose and configure the payment provider (see above).
- **Replace the demo catalogue with real Toorx data.** Model codes in `prisma/seed.ts` follow Toorx naming, but every spec, price and description is a placeholder. Use Toorx's official data sheets and your real prices (Admin → Products, or the seed).
- Replace the Unsplash placeholder photos (hotlinked from images.unsplash.com) with your own product photography. Edit image URLs in Admin → Products, or in the seed.
- Replace placeholder copy, policies (warranty, returns, delivery), contact details (currently placeholders) and currency (USD) in `src/config/site.ts`.
- Swap `public/brand/toorx-logo.png` for an official high-resolution or SVG Toorx logo. The current one was cut out of a small 300×60 JPEG.
- Transactional email (order confirmation, shipping updates) isn't implemented yet. The site doesn't claim to send any.
- The rate limiter is in-memory (one server instance). Use Redis or Upstash if you run several instances.
- Change or remove the demo accounts.
