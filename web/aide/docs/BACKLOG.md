# Aide Backlog

This backlog is structured to mirror GitHub Issues and Projects.

## Labels

- `aide`
- `feature`
- `task`
- `bug`
- `epic`
- `priority/p0`
- `priority/p1`
- `priority/p2`
- `priority/p3`
- `track/product-surface`
- `track/identity-trust`
- `track/booking-matching`
- `track/payment-payout`
- `track/operations`
- `track/platform-scale`
- `track/qa-release`

## Epics

- [ ] EPIC: Foundation and Infra
- [ ] EPIC: Identity and Trust
- [ ] EPIC: Booking and Matching
- [ ] EPIC: Payments and Payouts
- [ ] EPIC: Geo and Realtime
- [ ] EPIC: Admin and Support Operations

## MVP Issues to Create

### Foundation and Infra

- [ ] [Aide][Task] Configure Supabase project, environments, and schema migration flow
- [ ] [Aide][Task] Implement centralized config for brand/roles/categories/locales/features
- [ ] [Aide][Task] Add app-level auth boundary and role-based route guards
- [ ] [Aide][Task] Add observability baseline (structured logs + error tracking)

### Identity and Trust

- [ ] [Aide][Feature] Member identity verification workflow
- [ ] [Aide][Feature] Helper application workflow with manual approval queue
- [ ] [Aide][Feature] Background check status ingestion and reviewer tools
- [ ] [Aide][Feature] Ratings, reviews, and dispute/incident intake

### Booking and Matching

- [ ] [Aide][Feature] Create booking flow (ASAP + scheduled)
- [ ] [Aide][Feature] Bidding and offer acceptance flow
- [ ] [Aide][Feature] Matching engine using budget, rate, rating, location, and availability
- [ ] [Aide][Feature] Recurring booking setup and management
- [ ] [Aide][Feature] Favorite and rebook helper flow

### Payments and Payouts

- [ ] [Aide][Feature] Stripe Connect setup for marketplace payments
- [ ] [Aide][Feature] Authorize-then-capture flow for member checkout
- [ ] [Aide][Feature] Commission, cancellation fee, and no-show fee logic
- [ ] [Aide][Feature] Tip passthrough to helper (100%)
- [ ] [Aide][Feature] Weekly payouts + instant cash-out option

### Geo and Realtime

- [ ] [Aide][Feature] Mapbox address approximation and helper discovery map
- [ ] [Aide][Feature] Live tracking timeline and ETA updates
- [ ] [Aide][Feature] Helper service radius and blackout time controls

### Admin and Support Operations

- [ ] [Aide][Feature] Admin RBAC matrix and role management UI
- [ ] [Aide][Feature] Admin modules for users, helpers, bookings, payouts, disputes
- [ ] [Aide][Feature] Support dashboard with in-app chat and ticket queues
- [ ] [Aide][Feature] Promotions, featured listings, and referral configuration

## Not in V1

- Minor helpers
- Medical services
- Native iOS/Android clients
- Enterprise accounts
- Video calling
- Dynamic surge pricing
