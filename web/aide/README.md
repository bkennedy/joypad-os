# Aide Web App Scaffold

This folder contains a production-minded starter for the Aide marketplace web app.

## Goals met in this scaffold

- Config-driven branding and terminology (`Aide`, `Member`, `Helper`) in one module
- Marketplace page surface for landing, search, booking, and dashboards
- Separation between config, domain types, and UI shell
- Foundation for phased MVP implementation

## Run locally

```bash
cd web/aide
npm install
npm run dev
```

## Rename platform or roles

Edit only:
- `src/config/platform.ts`

This updates naming across pages without refactoring.

## Next integration steps

1. Add Supabase schema + auth + RBAC.
2. Add Stripe Connect payment auth/capture and payout logic.
3. Add Mapbox geocoding, proximity search, and live tracking.
4. Add messaging service, masking layer, and support workflows.
