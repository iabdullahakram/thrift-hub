# Marketplace API

[Project hub](../../README.md) · [Architecture](../../docs/architecture.md) · [Folder structure](../../docs/folder-structure.md)

**Status: scaffold only. No running API or installed backend framework.**

Each module owns its routes, validation schemas, services, repositories and tests. Start with catalog and identity, then inventory and orders. Cross-domain calls use explicit service interfaces; PostgreSQL owns transactional invariants.

Proposed Fastify/TypeScript + Supabase Auth/Postgres. Dependency selection and API implementation follow the 3D feasibility and design work.

Use naming such as catalog.routes.ts, catalog.service.ts, catalog.repository.ts, catalog.schema.ts, catalog.types.ts and catalog.test.ts. Create code only when it has a responsibility.
