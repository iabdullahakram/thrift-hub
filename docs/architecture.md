# Architecture and data design

Approved target: Next.js frontend → modular API → Supabase PostgreSQL/Auth/storage (Auth recommended) and separate Python AI worker. Azure Container Apps is a candidate runtime, not provisioned evidence. Fastify, pgvector and model-viewer are recommended pending compatibility checks. Existing five service directories remain unchanged until restructuring is approved.

Data domains: profiles/roles/sellers; products/categories/variants; media/condition/defects; generation jobs; stock/reservations; carts/orders/order items/payments; offers/reviews/disputes; embeddings; audit logs. ERD and migrations pending. Use transactional inventory constraints and idempotent checkout; Redis may assist but cannot replace durable database invariants. Store money as integer minor units or exact numeric values. Enforce ownership and RBAC, private evidence storage, signed URLs and least privilege.

Portability: Docker images, environment-specific Terraform, versioned migrations, independent backups, provider interfaces and secrets outside Git. No production architecture or performance claims until verified.
