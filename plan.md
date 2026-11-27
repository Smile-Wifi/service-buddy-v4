# Service Buddy AI Philippines — implementation plan

## Product scope
Build a responsive, mobile-first service marketplace prototype for the Philippines, inspired by the attached reference screen. The customer flow covers a home/discovery view, exactly 50 named service categories, search and category filters, featured pros, provider detail, booking creation/details, payment choice and booking tracking. Merchant and admin workspaces use the same demo-login entry and expose role-appropriate controls. The requested demo passwords are for a clearly labeled demonstration login only; the prototype will not present them as production-grade authentication or payment processing.

## Implementation approach
Use the initialized React + TypeScript + Tailwind frontend and the existing Express/tRPC/Drizzle starter. Implement a cohesive, interactive client-side demo first with seeded sample providers/services/bookings and localStorage persistence so login, booking creation, merchant accept/deny, service/availability updates, and admin CRUD can be exercised immediately in Preview. Keep app types/data access organized so persistence can later move behind tRPC and the already-enabled MySQL database; do not claim durable cross-device or real-time synchronization unless implemented. Payment methods (GCash, Maya, card, cash on service) are selection-only demo choices, not live payment integrations. Booking status changes will update the displayed timeline in the prototype.

## Product information architecture
- Customer: Home / Services, Search and category results, provider profile, Book Now details and cost summary, booking status/details, bookings, profile.
- Merchant: Overview, incoming bookings with Accept/Deny, services and rates, availability toggle, merchant profile and gallery.
- Admin: CMS overview, merchant management, service/category management, booking management.
- Shared login: select a demo role/account (Admin / Merchant / User), enter the requested password, and persist demo session. First-time customer profile collects name and mobile number.

## Visual direction
Follow the supplied mobile reference: warm ivory canvas, fresh deep greens, soft botanical green tints, rounded cards, pill search, approachable iconography, compact mobile bottom navigation, and clear Filipino peso pricing. Make the desktop layout a wider, intentional workspace while retaining the mobile-first hierarchy. Use a friendly geometric sans-serif, restrained shadows, accessible contrast and clear status chips. Keep AI branding as a small buddy mark/wordmark rather than a dominant robot illustration. Provider images are functional content and will be used where available; avoid reusing any unlicensed or watermarked search-result image.

## Main structure
- `client/src/pages/Home.tsx`: customer discovery and service catalogue.
- `client/src/pages/` role-specific screens for profile, booking details, merchant dashboard, admin dashboard and shared login.
- `client/src/components/`: shared header, navigation, provider/service cards, status timeline, dialogs and form controls.
- `client/src/lib/`: marketplace types, seeded catalogue/providers and localStorage-backed demo state.
- `client/src/App.tsx` and `client/public/manus-routes.json`: application routes and route manifest.
- `client/src/index.css`: marketplace palette, typography and responsive component styling.
- Existing `server/`, `drizzle/` and tRPC starter stay intact for this front-end-first demo; no schema or live payment claims are included in this phase.

## Prototype boundaries
The merchant/admin controls edit the local demo dataset in the current browser. Their changes are not live to other users and are not backed by multi-user permissions. Customer/provder messaging and call actions are demo contact affordances unless a usable destination is available. Tax/platform/service charge rates shown in the cost summary are transparent demo estimates. GCash, Maya, cards and cash are payment-method choices only; no money is charged. A production launch would require secure server-side credentials/sessions, authorization, database-backed CRUD and live event updates, payment-provider onboarding, privacy/security review and real provider data.
