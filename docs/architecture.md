# Architecture and data design

[Project hub](../README.md) · [Requirements](requirements.md) · [Design](design.md)

## Target system

```mermaid
flowchart TD
 U["Buyer / Seller / Admin"] --> W["Next.js"]
 W --> A["Modular API"]
 A --> D["Supabase PostgreSQL"]
 A --> S["Media storage"]
 A --> J["AI job queue"]
 J --> P["Python worker"]
 P --> S
```

> **Status:** proposed design / requirements; not verified implementation.

## Details

Approved target: Next.js frontend → modular API → Supabase PostgreSQL/Auth/storage (Auth recommended) and separate Python AI worker. Azure Container Apps is a candidate runtime, not provisioned evidence. Fastify, pgvector and model-viewer are recommended pending compatibility checks. The five placeholder services have been consolidated into reserved API and AI worker workspaces. See [folder structure](folder-structure.md).

Data domains: profiles/roles/sellers; products/categories/variants; media/condition/defects; generation jobs; stock/reservations; carts/orders/order items/payments; offers/reviews/disputes; embeddings; audit logs. ERD and migrations pending. Use transactional inventory constraints and idempotent checkout; Redis may assist but cannot replace durable database invariants. Store money as integer minor units or exact numeric values. Enforce ownership and RBAC, private evidence storage, signed URLs and least privilege.

Portability: Docker images, environment-specific Terraform, versioned migrations, independent backups, provider interfaces and secrets outside Git. No production architecture or performance claims until verified.

## Phase 5 web route boundary

The shared root layout mounts the navigation, footer, motion provider and visit-only marketplace context. The homepage, /explore and /product/[id] use the shared typed sample catalog and ProductCard. Catalog search, category/condition/price/saved filters and sorting are encoded in URL parameters; product IDs resolve through static params and an unavailable-listing boundary. The context stores only demo item IDs, not credentials or payment data, and resets on reload. Replace the sample data module with an API adapter when the backend catalog is implemented; keep inventory, prices, offers and orders authoritative server-side.
