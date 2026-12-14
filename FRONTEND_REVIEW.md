# Frontend review and launch readiness

The storefront has been refreshed in the existing Next.js application. It remains a demo commerce application and must not accept real orders until the integrations below are complete.

## Frontend improvements

- Introduced an editorial sportswear direction with oversized typography, lime accents, a photographic hero, and consistent buttons and product cards.
- Added keyboard-accessible featured collection controls with matching products and collection links. Product content stays server rendered.
- Refined navigation, sport discovery, retro merchandising, and the personalization section.
- Kept theme persistence, product customization, wishlist, cart, filters, and checkout flows.
- Fixed narrow-screen newsletter overflow at its source: intrinsic sizing in the footer grid.
- Removed an unsupported checkout encryption claim and made newsletter feedback disclose that no subscription is created.
- Preserved the demo notice and reduced-motion support.

## Blockers before accepting real orders

| Priority | Finding                                                                                                                                                                             | Required work                                                                                                                                                                                                                        |
| -------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Critical | Checkout creates browser-local orders; wallet/card payments are simulated. See `src/components/checkout/checkout-view.tsx`, `simulated-payment.tsx`, and `src/lib/store/stores.ts`. | Add a server order service, database, server-validated prices and inventory, payment provider integration, verified webhooks, and order confirmation delivery. Validate stock atomically and make payment/order creation idempotent. |
| Critical | Sign-in creates a local profile without authenticating a user. See `src/components/account/sign-in-form.tsx`.                                                                       | Integrate real authentication, secure server sessions, and authorization for addresses and order history.                                                                                                                            |
| High     | Catalog, stock, reviews, and community content are demo data. See `src/lib/data` and `src/components/home/community-gallery.tsx`.                                                   | Supply verified products, licensed product photography, live inventory, actual reviews, and approved community content. Confirm pricing, sizing, shipping, and return policies.                                                      |
| High     | Newsletter and contact forms have no delivery integration. See `src/components/layout/newsletter-form.tsx` and `contact-form.tsx`.                                                  | Connect backend services, handle provider failures, apply abuse protection, and show success only after confirmed persistence or delivery.                                                                                           |
| High     | Customer addresses and order snapshots persist in browser storage. See `src/lib/store/stores.ts`.                                                                                   | Move customer/order records to authorized server storage and define privacy, retention, and deletion controls.                                                                                                                       |
| High     | Contact details, social links, and the public origin are placeholders. See `src/lib/config.ts` and `.env.example`.                                                                  | Configure the actual business identity, support contacts, social profiles, and `NEXT_PUBLIC_SITE_URL` before generating production metadata.                                                                                         |

## Verification

Run `npm run check` for lint, TypeScript, unit tests, and the production build. After a successful build, run `npm run test:e2e` for shopping, accessibility, themes, featured collection controls, newsletter feedback, and responsive layout checks. The browser suite includes mobile and desktop projects; the responsive regression check waits for fonts and covers widths of 360, 768, 1024, and 1440 pixels.

Automated accessibility checks supplement manual testing; they do not establish full accessibility compliance. Deploy only after the real commerce integrations have their own integration tests and have been exercised in the payment provider's sandbox.
