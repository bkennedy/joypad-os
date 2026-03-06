# Aide Architecture Baseline

## Recommended stack

- Next.js (App Router)
- TypeScript
- Tailwind + component system (next step)
- Supabase (Auth + Postgres + Storage + Realtime)
- Stripe Connect (payments + payouts)
- Mapbox (maps + proximity)

If a major stack change is proposed, require founder confirmation before migration.

## Config-driven product primitives

Centralized in `src/config/platform.ts`:
- Brand name
- Role naming
- Category seed list
- Feature toggles
- Support channel toggles

## Domain boundaries

1. Identity Service
- Auth providers: email, Google, Apple, phone
- Verification and helper approval lifecycle

2. Marketplace Service
- Booking request lifecycle
- Match scoring and assignment
- Bid/offer workflow

3. Payment Service
- Authorization/capture
- Commission and fees
- Payout schedule + instant cash-out

4. Operations Service
- Admin RBAC
- Disputes/incidents
- Support workflows

5. Geo/Realtime Service
- Nearby helper discovery
- Live tracking events
- ETA calculations

## Data model (high level)

1. Users and Profiles
2. Helper Applications and Verification Artifacts
3. Service Categories and City Coverage
4. Bookings and Booking Events
5. Bids and Offers
6. Payments, Fees, and Payouts
7. Reviews, Disputes, and Support Tickets
8. Feature Flags and Localized Content
