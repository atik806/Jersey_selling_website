# KITLINE — jersey store frontend

A production-quality storefront for a jersey shop selling football, cricket, basketball, baseball, hockey and esports jerseys in Bangladesh. It is **frontend-only**: products come from demo data, and the bag, wishlist, account and orders live in the browser's `localStorage`. The data layer is isolated so a real API can replace it without touching components.

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript, Tailwind CSS 4, Radix Dialog and Zod.

## Getting started

```bash
npm install
npm run dev          # http://localhost:3000
```

| Script              | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Development server                              |
| `npm run build`     | Production build                                |
| `npm start`         | Serve the production build                      |
| `npm run lint`      | ESLint                                          |
| `npm run typecheck` | TypeScript, no emit                             |
| `npm test`          | Unit tests (Vitest)                             |
| `npm run test:e2e`  | Playwright end-to-end + axe accessibility tests |
| `npm run format`    | Prettier                                        |
| `npm run check`     | lint + typecheck + unit tests + build           |

End-to-end tests run against a production server on port 3107 (`npm run build` first; the config starts `next start` if nothing is listening). Override with `PORT=…`.

## Features

- **Live jersey customizer** — on customizable products, type a name and number and choose a lettering style; the jersey render updates as you type, flips to the back automatically, validates input, and asks the shopper to review both sides and the price before adding to the bag. The customization follows the item through the mini-cart, bag, checkout and order pages.
- **Sport-specific product renders** — vector jerseys (`src/components/product/jersey-render.tsx`) with a distinct silhouette per sport (tee, collared cricket shirt, basketball tank, button-front baseball, hockey sweater, esports raglan), fabric shading and front/back/detail views.
- **Shop** — `/shop`, `/shop/[sport]`, `/collections/[slug]` and `/search` with URL-based filters (sport, collection, size, colour, price range, audience, availability, customizable, sale), sorting, active-filter chips, "load more", a mobile filter sheet with a live result count, and empty states.
- **Product page** — gallery with thumbnails, swipe, lightbox and zoom; per-size stock; size guide (cm/in); quantity limits; delivery estimate; reviews with breakdown, sorting and a review form; "complete the look", related and recently viewed products; sticky mobile add-to-bag; Product JSON-LD.
- **Bag & checkout** — mini-cart drawer, free-delivery progress, undoable removal, save for later, promo codes, single-page checkout with Bangladesh division/district address form, inside/outside Dhaka delivery fees, saved addresses, error summary, and payment choice (cash on delivery completes directly; bKash/Nagad/card show a simulated payment step that can succeed or fail).
- **After purchase** — order confirmation with status timeline and print receipt, order tracking by order number + phone, account with order history, saved addresses and profile, wishlist.
- **Content** — about, contact (validated form), searchable FAQ, shipping, returns, size guide, privacy, terms, custom 404 and error pages.
- **SEO** — per-page metadata, canonical URLs, Open Graph image, `sitemap.xml`, `robots.txt`, Product/Breadcrumb/Organization/FAQ structured data.

## Project structure

```
src/
  app/                    routes (one folder per page)
  components/
    ui/                   design-system primitives (Button, Field, Sheet, Toast, Carousel…)
    layout/               header, mega menu, search, mini-cart, footer, content pages
    product/              jersey render, product card, gallery, customizer, reviews
    shop/                 listing view, filters, sort, navigation state
    cart/ checkout/ account/ home/
  lib/
    config.ts             brand, contact, delivery fees, promo codes, payment methods, demo flag
    data/                 demo catalog + async data API
    cart.ts orders.ts     pure business logic (prices, stock caps, totals, order snapshots)
    validation.ts         shared Zod schemas
    store/                localStorage stores for useSyncExternalStore
tests/
  unit/                   Vitest
  e2e/                    Playwright + axe
legacy-v1/                the previous UI, kept for reference — safe to delete
```

Design tokens (colours, type, radii, shadows, motion) are defined in `src/app/globals.css` under `@theme`. `/styleguide` shows them along with the components.

## Changing store settings

Edit `src/lib/config.ts`: brand name, contact details, delivery fees and free-delivery threshold, customization price and rules, return window, promo codes, payment methods. Set `siteConfig.demoMode = false` to hide the demo banner. Set `NEXT_PUBLIC_SITE_URL` for canonical URLs, the sitemap and Open Graph tags.

Products are in `src/lib/data/products.ts`. Each product has a `design` (colours + pattern) used to draw its render; replace this with photography by adding image URLs and swapping `ProductArt` for `next/image`.

## Connecting a backend

- **Catalog:** pages read data only through the async functions in `src/lib/data/index.ts` (`getProducts`, `getProduct`, `getReviews`, …). Replace their bodies with API calls. The client-side helpers in `src/lib/data/catalog.ts` (used by the bag) would become an API lookup or be passed product data from the server.
- **Cart and orders:** `src/lib/store/stores.ts` holds the bag, wishlist, orders and account in `localStorage`. Move these behind server actions/route handlers, and **re-validate prices, stock, promo codes and totals on the server** — the client logic in `src/lib/cart.ts` is for display only.
- **Payments:** `src/components/checkout/simulated-payment.tsx` stands in for the provider's hosted page. A real integration redirects to bKash/Nagad/the card gateway and marks the order paid only from a verified server-side webhook.
- **Auth:** `src/components/account/sign-in-form.tsx` is a demo that stores a profile locally and never stores the password. Replace it with a real auth provider.

## Before launch

- Real product photography or supplier renders, and accurate size measurements (current charts are illustrative).
- Real business details in `config.ts`, reviewed privacy policy, terms and returns policy.
- Backend for orders, inventory, payments (with webhooks), email/SMS notifications and auth.
- Confirm payment-provider support and fees for bKash, Nagad and cards.
- Run Lighthouse against the deployed site; local checks measured LCP ≈ 1.1 s and CLS 0 on a throttled mobile profile.
