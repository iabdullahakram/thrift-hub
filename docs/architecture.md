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
