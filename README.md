<div align="center">

<img src="docs/assets/hero.svg" alt="Thrift Hub — Shop new, discover pre-loved, explore in 3D" width="100%">

[![Development](https://img.shields.io/badge/status-development-7955ED)](docs/requirements.md) [![Next.js](https://img.shields.io/badge/Next.js-16.5.3-18181B?logo=nextdotjs)](docs/tech-stack.md) [![CI](https://github.com/iabdullahakram/thrift-hub/actions/workflows/ci.yml/badge.svg)](https://github.com/iabdullahakram/thrift-hub/actions/workflows/ci.yml) [![Sandbox](https://img.shields.io/badge/payments-sandbox-83DDE0)](docs/requirements.md)

**An academic multi-vendor marketplace for new and pre-loved products, with AI-powered 3D product visualization.**

[Prototype](https://thrifthub-two.vercel.app) · [Academic report](https://docs.google.com/document/d/1vZwHrRO3UNTVytbJAdchogMtdwzQo2b3ahRUq_8RxS8/view) · [Figma UI/UX draft](https://www.figma.com/design/Jsxt4kR1EvNfP20tQ2J1lw) · [Architecture](docs/architecture.md) · [Folder guide](docs/folder-structure.md)
</div>

> [!IMPORTANT]
> Development-stage prototype. Phases 1–9 include the editorial marketplace, Supabase Auth and seller inventory, seller-approved 3D viewer and free-provider worker, account wishlist, shopping bag and atomic sandbox orders. Email OTP UI and hosted template are configured; authorized delivery testing is pending. Fresh AI generation requires an authenticated worker and queued listing. No real payments or shipping. The deployment must be verified separately.

## Experience

| 🛍️ Shop new | ♻️ Shop pre-loved | 🧊 Explore in 3D |
| :--- | :--- | :--- |
| Stock and variants | Condition and defect evidence | Original photos + optional interactive model |

```mermaid
flowchart LR
  A[Seller photos] --> B[AI job] --> C[Optimized GLB] --> D{Seller review}
  D -->|Approved| E[2D + 3D listing]
  D -->|Failed or rejected| F[Original 2D photos]
  classDef ai fill:#7955ED,color:white,stroke:#7955ED
  classDef photo fill:#83DDE0,color:#18181B,stroke:#83DDE0
  class B,C ai
  class A,E,F photo
```

## Workspace

![Workspace map — implemented frontend and reserved modules](docs/assets/workspace-map.svg)

| Workspace | Status |
| --- | --- |
| [`apps/web`](apps/web/README.md) | Existing frontend, reorganized by feature |
| [`services/api`](services/api/README.md) | Modular API scaffold |
| [`services/ai-worker`](services/ai-worker/README.md) | Local generation worker and validation |
| [`packages/shared-types`](packages/shared-types/README.md) | Shared contracts scaffold |
| [`database`](database/README.md) | Supabase migration/seed workspace |
| [`infra`](infra/README.md) | Local Compose + inactive cloud scaffolding |

## Stack at a glance

| Layer | Installed / selected | Next step |
| --- | --- | --- |
| Web | Next.js 16.5.3 · React 19.3.1 · TypeScript 5.9.3 | Build features |
| UI | Tailwind 4.3.3 · Phosphor 2.1.10 · Framer Motion 15.0.3 | Approved design system |
| API | TypeScript workspace | Fastify candidate; not installed |
| AI | Python workspace | GLB pipeline, viewer, visual search experiments |
| Data | Supabase PostgreSQL approved | Schema + migrations, Auth/Storage |
| DevOps | pnpm 12.30.1 · Turbo · GitHub Actions · Docker | Azure/Terraform pending |

[Full dependency and library plan →](docs/tech-stack.md)

## Local development

```mermaid
flowchart LR
  A[Clone] --> B[Install locked dependencies] --> C[Run web] --> D[Open localhost]
  classDef accent fill:#D5EF83,color:#18181B,stroke:#D5EF83
  class B,D accent
```

Prerequisites: Git, Node.js (CI uses 22; local verification used 26.14.0), pnpm 12.30.1. Docker is optional for the local database.

```bash
git clone https://github.com/iabdullahakram/thrift-hub.git
cd thrift-hub
pnpm install --frozen-lockfile
pnpm --filter web dev
```

Open [http://localhost:3000](http://localhost:3000).

| Check | Command |
| --- | --- |
| Type-check | `pnpm --filter web exec tsc --noEmit` |
| Lint | `pnpm --filter web lint` |
| Production build | `pnpm --filter web build` |
| Optional local DB | `docker compose -f infra/docker/compose.yml up -d` |

> [!NOTE]
> The API workspace remains a scaffold; see [AI worker setup](services/ai-worker/README.md) for local generation. Terraform roots are placeholders and the old cloud deployment workflow is inactive. Do not provision resources until approved.

## Documentation hub

| Read | What you will find |
| --- | --- |
| [Academic report](https://docs.google.com/document/d/1vZwHrRO3UNTVytbJAdchogMtdwzQo2b3ahRUq_8RxS8/view) | Living university report (Google sharing settings determine access) |
| [Project status](docs/project-status.md) | Phase-by-phase delivery and remaining acceptance gates |
| [Commerce](docs/commerce.md) | Account shopping bag, wishlist and sandbox orders |
| [Requirements](docs/requirements.md) | FR-01–FR-20 and acceptance targets |
| [Folder structure](docs/folder-structure.md) | Naming and where to add each file |
| [Architecture](docs/architecture.md) | Target system, data boundaries |
| [Tech stack](docs/tech-stack.md) | Verified versions and planned dependencies |
| [AI research](docs/ai-research.md) | 3D generation and visual search |
| [Design](docs/design.md) | Experience map, AI viewer and proposed design direction |
| [Design system & Figma](docs/design-system.md) | Implemented homepage, palette, typography, shared components, onboarding and motion rules |
| [Deployment](docs/deployment.md) | Portable infra, Git and CI |
| [Testing](docs/testing.md) | Reproducible local browser, SQL security and future evidence gates |
| [Authentication setup](docs/authentication.md) | Supabase configuration, account security and email-delivery limitations |
| [ADR 0001](docs/adr/0001-baseline.md) · [ADR 0002](docs/adr/0002-workspace-structure.md) | Decisions |
| [Agent rules](AGENTS.md) · [Web rules](apps/web/AGENTS.md) | Coding conventions |
| [Changelog](CHANGELOG.md) | Development milestones |

**Project links:** [GitHub](https://github.com/iabdullahakram/thrift-hub) · [Vercel dashboard](https://vercel.com/abdullah-chaudharys-projects/thrifthub) · [CI runs](https://github.com/iabdullahakram/thrift-hub/actions)

## Roadmap

- [x] Requirements baseline and documentation
- [x] Workspace organization
- [ ] 3D feasibility benchmark
- [x] Marketplace palette and typography foundation
- [x] Shared button/link primitives and preview toggle states
- [x] Shared UI foundation (cards, inputs, badges, feedback, modal drawer and motion)
- [x] Creative homepage redesign, guided onboarding and local browser smoke test
- [ ] Full accessibility, performance and cross-browser review
- [ ] Full Figma design and approval
- [x] Marketplace catalog and product detail frontend (sample data)
- [x] Supabase authentication integration, account profiles and help centre (positive email flow awaiting verification)
- [ ] Public SMTP, redirect settings and complete authentication acceptance
- [ ] Core API, live catalog and data model
- [x] Seller studio and seller-owned product listing management (pilot) — [workflow & evidence](docs/seller-studio.md)
- [x] 3D visualization pilot pipeline and buyer viewer — [workflow & limitations](docs/3d-visualization.md)
- [ ] Authenticated provider generation and seller acceptance
- [ ] Commerce and trust
- [ ] Visual search, cloud deployment, testing and submission
