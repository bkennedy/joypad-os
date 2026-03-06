# Aide Implementation Plan

## Delivery tracks

1. Product Surface Track
- Finalize page-level UX for member, helper, admin, support.
- Convert static shells to working forms and state-driven flows.

2. Identity and Trust Track
- Implement identity verification workflows for both roles.
- Integrate background check provider and manual approval queue.
- Add disputes, incidents, and moderation queues.

3. Booking and Matching Track
- Implement ASAP + scheduled request flow.
- Add estimate + member budget + helper base-rate matching score.
- Add instant booking and bid/offer flow.

4. Payment and Payout Track
- Implement authorize-then-capture.
- Implement commission, cancellation/no-show logic, and tips.
- Implement weekly payout + instant cash-out option.

5. Operations Track
- Implement admin RBAC roles and permissions.
- Implement support dashboard (chat + ticketing).
- Add content/category/city management.

6. Platform Scale Track
- Add i18n framework (language packs later).
- Add analytics, feature flags, and audit logs.
- Prepare API boundaries for mobile apps.

## MVP acceptance criteria

1. Members can create, book, and track jobs.
2. Helpers can onboard, get approved, and complete jobs.
3. Payments and payouts execute through marketplace flow.
4. Admin can approve helpers and resolve disputes.
5. Support team can handle member/helper issues.

## Exclusions (V1)

1. Minor helpers
2. Medical services
3. Native mobile apps
4. Enterprise accounts
5. Video calling
