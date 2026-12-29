<div align="center">

<img src="docs/assets/hero.svg" alt="Thrift Hub: Shop new, discover pre-loved, explore in 3D" width="100%">

[![Status](https://img.shields.io/badge/status-development-7955ED)](docs/requirements.md)
[![Next.js](https://img.shields.io/badge/Next.js-16.5.3-18181B?logo=nextdotjs)](apps/web/README.md)
[![Azure](https://img.shields.io/badge/Azure-planned-0078D4)](docs/deployment.md)
[![Payments](https://img.shields.io/badge/payments-sandbox-83DDE0)](docs/requirements.md)

**An academic hybrid marketplace with AI-assisted product visualization.**

[Website](https://thrifthub-two.vercel.app) · [Requirements](docs/requirements.md) · [Architecture](docs/architecture.md) · [Design](docs/design.md)

</div>

## The experience

| Shop new | Shop pre-loved | Explore in 3D |
| :--- | :--- | :--- |
| Multi-unit stock and variants | Unique items and condition evidence | Optional interactive models, original photos always available |

## How it works

```mermaid
flowchart LR
 A["Seller photos"] --> B["AI generation job"]
 B --> C["Review and optimize GLB"]
 C --> D["Product listing"]
 D --> E["Original 2D photos"]
 D --> F["Optional 3D viewer"]
```

> [!NOTE]
> This is the planned workflow, not a screenshot or completed implementation. AI-generated surfaces are approximations.

## Documentation hub

- [Academic FYP report](https://docs.google.com/document/d/1vZwHrRO3UNTVytbJAdchogMtdwzQo2b3ahRUq_8RxS8/edit)
- [GitHub repository](https://github.com/iabdullahakram/thrift-hub)
- [Vercel deployment](https://thrifthub-two.vercel.app) (access and runtime not verified)
- [Vercel project dashboard](https://vercel.com/abdullah-chaudharys-projects/thrifthub)
- [Requirements](docs/requirements.md)
- [Architecture and database](docs/architecture.md)
- [AI research](docs/ai-research.md)
- [Design direction](docs/design.md)
- [Deployment and DevOps](docs/deployment.md)
- [Testing](docs/testing.md)
- [Decision register](docs/adr/0001-baseline.md)
- [Web workspace](apps/web/README.md)
- [Web coding guidance](apps/web/AGENTS.md)
- [Changelog](CHANGELOG.md)

## Status (29 December 2026)
Homepage, responsive navigation and static search prototype exist. Backend service folders and infrastructure templates are scaffolding. No verified full-stack marketplace, AI generation, payment or load-test results yet.

## Existing stack
Next.js 16.5.3, React 19.3.1, TypeScript 5.9.3, Tailwind 4.3.3, Phosphor 2.1.10, Framer Motion 15.0.3, pnpm 12.30.1. Local Node 26.14.0; CI and service containers use Node 22 (alignment pending).

## Local development (existing frontend)
Run `pnpm install --frozen-lockfile`, then `pnpm --filter web dev`. Optional local PostgreSQL/Redis: `docker compose -f infra/docker/docker-compose.yml up -d`. Do not expose local database ports publicly. No production credentials in Git.

## Roadmap
Requirements and 3D feasibility → design approval → modular API and database → listing/3D pipeline → commerce → trust and search → deployment/testing → final report. See linked documentation for scope and acceptance criteria.
