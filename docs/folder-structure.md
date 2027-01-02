# Repository structure

[Project hub](../README.md) · [Stack](tech-stack.md) · [Architecture](architecture.md)

![Current workspace map](assets/workspace-map.svg)

## Where each file belongs

```text
thrift-hub/
├── .github/workflows/        # Frontend CI
├── apps/web/
│   ├── public/              # Static media (marketplace/ concept photography)
│   ├── src/
│   │   ├── app/             # Next.js routes, metadata, layouts
│   │   ├── components/
│   │   │   ├── layout/       # Navbar, footer, navigation controls
│   │   │   ├── ui/           # Shared UI primitives (buttons, cards, inputs, feedback, overlays)
│   │   │   └── feedback/     # States and notifications (reserved)
│   │   ├── features/
│   │   │   ├── home/         # Homepage, guide and onboarding tour
│   │   │   ├── marketplace/  # Shared sample data, product cards and visit-only state
│   │   │   ├── catalog/      # URL filters, search, sorting, mobile filter drawer
│   │   │   ├── product-detail/ # Gallery, purchase panel, reports and related finds
│   │   │   └── ...
│   │   ├── hooks/           # Shared React hooks
│   │   ├── lib/             # Shared adapters
│   │   ├── styles/          # Shared design tokens and styles
│   │   └── types/           # Web-only types
│   └── tests/              # Local production homepage and marketplace smoke tests; future unit/E2E
├── services/
│   ├── api/src/modules/     # One bounded domain per directory
│   └── ai-worker/src/thrift_hub_ai_worker/
│       ├── jobs/            # Async processing
│       ├── providers/       # AI provider adapters
│       ├── pipelines/       # 3D / embeddings
│       ├── storage/         # Media adapter
│       └── config/
├── packages/shared-types/  # Cross-service contracts
├── database/               # supabase/migrations, seeds, database tests
├── infra/
│   ├── docker/compose.yml   # Local DB + Redis
│   ├── terraform/          # Reserved environment roots & modules
│   └── examples/           # Inactive legacy templates
└── docs/                   # Engineering and research docs
```

## Existing frontend — one component, one file

| UI | Location |
| --- | --- |
| Homepage composition | `features/home/components/home-content.tsx` |
| Hero | `hero-section.tsx`, `hero-copy.tsx`, `hero-visual.tsx` |
| Product drops | `drops-section.tsx`, `drop-card.tsx` |
| Trust | `trust-section.tsx`, `trust-step-card.tsx` |
| 2D/3D concept | `experience-section.tsx`, `experience-preview.tsx`, `preview-mode-toggle.tsx` |
| Seller CTA / footer | `seller-cta.tsx`, `components/layout/site-footer.tsx` |
| Navigation | `components/layout/navigation/` (brand, mode, language, cart, help, sell, mobile, search, mega menu) |
| Mock data and types | Feature `data/` and `types/` |
| Existing homepage styles | `features/home/styles/` ordered via `index.css` |

## Naming and boundaries

| Kind | Rule | Example |
| --- | --- | --- |
| Directory and TS file | lowercase kebab-case | `product-detail/product-card.tsx` |
| React component | PascalCase export | `ProductCard` |
| Hook / function | camelCase identifier; kebab filename | `use-product-search.ts` → `useProductSearch` |
| Data and type files | descriptive names | `product-suggestions.ts`, `product.ts` |
| API module file | domain + responsibility | `catalog.routes.ts`, `catalog.service.ts`, `catalog.repository.ts` |
| Python import package/module | snake_case (Python requirement) | `thrift_hub_ai_worker` |
| Framework/config filenames | preserve required names | `page.tsx`, `layout.tsx`, `package.json`, `__init__.py`, `AGENTS.md` |
| Database migration | ordered identifier + description | `20270101090000_create_products.sql` (Supabase CLI convention) |

```mermaid
flowchart TD
  A[New functionality] --> B{Where is it used?}
  B -->|URL| C[app route]
  B -->|Feature specific UI| D[features/domain/components]
  B -->|Shared UI| E[components/ui]
  B -->|Business rules| F[services/api/src/modules/domain]
  B -->|AI processing| G[AI worker pipelines/providers]
  B -->|Schema| H[database/supabase/migrations]
```

- Put state, data, types and styling near the feature. Promote code to shared folders only after genuine reuse.
- Keep routes thin; verify authorization and transaction invariants in the API. Never import server secrets into client components.
- Start with a single meaningful export per component file. Avoid placeholder implementation files, huge barrels, unnecessary abstractions and circular imports.
- `.gitkeep` marks reserved directories, not finished features. Do not create public routes until implemented.
- Use feature branches, small commits, lint/types/build, update docs with verified evidence.

## Infra and migration

The five previous services were placeholder-only and are replaced by `services/api` and `services/ai-worker`. Historical source remains available in Git. Kubernetes and old Azure IaC/CD examples are inactive. No cloud resource provisioned.

See [API workspace](../services/api/README.md), [AI worker](../services/ai-worker/README.md), [infra](../infra/README.md) and [ADR 0002](adr/0002-workspace-structure.md).

## Phase 6 additions

- apps/web/src/app/{login,register,forgot-password,reset-password,account,auth/confirm,help,help/rules} — App Router entry points.
- features/auth — isolated form, validation, profile, server action and account UI modules.
- features/help — topic data, help centre and styles; features/locale — core bilingual provider and text component.
- src/lib/supabase and src/proxy.ts — cookie-bound client, config and session refresh.
- database/supabase/migrations/20270102015502_account_profiles.sql and database/tests/account-rls.sql — applied schema and rollback-only authorization test.
- apps/web/tests/account-help-smoke.sh — local production account/help/locale checks.

## Phase 7 — Seller Studio

Phase 7 adds `apps/web/src/features/seller/{components,lib,styles}`, `app/seller/listings/{new,[id]}`, `app/listing/[id]`, and the seller migration and SQL test under `database/`. The guide is located under the existing home feature and shared site-tour stylesheet.

## Phase 8 — AI 3D visualization

Phase 8 code is under apps/web/src/features/visualization and services/ai-worker/src/thrift_hub_ai_worker/{worker.py,pipelines}; migration and rollback test under database.

Phase 9: apps/web/src/features/commerce contains buyer/seller shopping UI, server actions and styles; app/cart, app/wishlist, app/orders and app/login/otp are route entrypoints. Commerce migration and rollback-only verification belong under database/supabase/migrations and database/tests; implementation notes are in docs/commerce.md.
