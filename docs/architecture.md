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

## Phase 6 — Identity boundary

Supabase Auth owns email/password credentials and sessions. Next.js Server Actions handle credentials, callback exchanges PKCE code or an allow-listed token hash, and Proxy refreshes cookies; protected account reads and mutations check getUser server-side. Session-dependent navigation is streamed behind Suspense, not shared-cached. Public profile rows are keyed to auth.users.id; RLS and column privileges enforce owner-only access. Buyer/seller metadata is only a display preference and never an admin claim. Future seller authorization/inventory must be server-enforced. No server secret key is required. See [authentication setup](authentication.md).

## Phase 7 — Seller Studio

Phase 7 adds Supabase seller-owned listings and private media storage with RLS; public reads only published records, server actions validate updates, and the homepage/catalog use dedicated live inventory sections. See [seller studio](seller-studio.md).

## Phase 8 — AI 3D visualization

Phase 8 adds a separate operator-triggered Python worker, private job metadata and GLB Storage, seller approval and a lazy buyer WebGL component. See [3D visualization](3d-visualization.md).

Phase 9 commerce uses Supabase RLS for owner and participant access; authenticated invoker RPCs call private security-definer functions to lock inventory and produce sandbox orders atomically. No service-role credentials or actual payment processor are used by the frontend. See [commerce](commerce.md).
