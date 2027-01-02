# Web workspace

[Project hub](../../README.md) · [Folder guide](../../docs/folder-structure.md) · [Design](../../docs/design.md) · [Tech stack](../../docs/tech-stack.md)

**Existing frontend prototype** — homepage, navigation, search suggestions and demo 2D/3D toggle. Real product/checkout/AI routes remain pending.

```text
src/
├── app/
├── components/layout/navigation/
├── features/home/components/
├── features/home/data/
├── features/home/styles/
└── features/home/types/
```

From the repository root:

```bash
pnpm install --frozen-lockfile
pnpm --filter web dev
pnpm --filter web lint
pnpm --filter web exec tsc --noEmit
pnpm --filter web build
```

Read [AGENTS.md](AGENTS.md) before changes. Future feature directories are reserved, not implemented. One meaningful component per file; reusable UI goes in `components/ui`.

## Marketplace routes (Phase 5)

- `/` — discovery, guided tour and sample collection.
- `/explore` — eight sample listings with search, URL filters and sorting.
- `/product/[id]` — product details, photo inspection, condition notes, related products, visit-only saved and bag actions.

Run `pnpm --filter web dev` from the repository root. Build first, then run `bash apps/web/tests/marketplace-smoke.sh` and `bash apps/web/tests/homepage-smoke.sh` from the root for local production Chrome smoke tests. Sample data and the 3D photo simulation are not connected to live services.

## Phase 6 accounts and guidance

Copy .env.example to .env.local and configure the project URL, publishable key and SITE_URL. The existing Ubuntu workspace has a local ignored configuration. New routes: /login, /register, /forgot-password, /reset-password, /account, /auth/confirm, /help and /help/rules. See [authentication setup](../../docs/authentication.md) for redirects, email restrictions and verification. Run bash apps/web/tests/account-help-smoke.sh after a production build from the repo root.

## Phase 7 — Seller Studio

Phase 7 routes /seller, /seller/listings/new, /seller/listings/[id] and /listing/[id]. Run seller-smoke.sh after a production build with Supabase environment configured. See [seller studio](../../docs/seller-studio.md).

## Phase 8 — AI 3D visualization

Phase 8 adds optional lazy GLB viewer and seller reconstruction queue within existing routes. Test with viewer-smoke.sh and a permissioned local GLB.
