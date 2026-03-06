# GitHub and Vercel Setup

## 1. Push branch

```bash
git checkout -b codex/aide-web-foundation
git add web/aide .github/ISSUE_TEMPLATE
git commit -m "Add Aide web scaffold, backlog, and issue templates"
git push -u origin codex/aide-web-foundation
```

## 2. Create GitHub labels

Create these labels in GitHub once:

- aide
- feature
- task
- bug
- epic
- priority/p0
- priority/p1
- priority/p2
- priority/p3
- track/product-surface
- track/identity-trust
- track/booking-matching
- track/payment-payout
- track/operations
- track/platform-scale
- track/qa-release

## 3. Create project/backlog board

Create a GitHub Project with columns:

1. Backlog
2. Ready
3. In Progress
4. Review
5. Done

Add custom fields:

- Priority (P0-P3)
- Track
- Milestone (MVP, Phase 2, Phase 3)

## 4. Seed issues

Use `web/aide/docs/BACKLOG.md` and create each checkbox line as an issue.

## 5. Connect Vercel

In Vercel:

1. Import the GitHub repository.
2. Set Root Directory to `web/aide`.
3. Framework preset: Next.js.
4. Build command: `npm run build`.
5. Install command: `npm install`.
6. Add env vars from `web/aide/.env.example`.
7. Enable preview deployments for pull requests.
