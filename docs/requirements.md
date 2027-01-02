# Requirements baseline — 2026-12-29

[Project hub](../README.md) · [Requirements](requirements.md) · [Design](design.md)

## Product domains

```mermaid
flowchart TD
 H["Thrift Hub"] --> B["Buyer"]
 H --> S["Seller"]
 H --> A["Admin"]
 B --> C["Discover / inspect / checkout"]
 S --> D["List / generate 3D / fulfill"]
 A --> E["Moderate / audit / resolve"]
```

> **Status:** proposed design / requirements; not verified implementation.

## Details

Approved: equal hybrid marketplace; AI-generated 3D core; optional 2D/3D; Next.js with modular backend and separate AI worker; Azure with Docker/Terraform portability; Supabase PostgreSQL/free-tier storage; condition reports and smart bargaining; advanced visual search; sandbox payments only.

| ID | Requirement | Acceptance target |
|---|---|---|
| FR-01 | Authentication | Users can register/login; role checks enforced server-side |
| FR-02 | Hybrid marketplace | New and pre-loved sections have equal visibility |
| FR-03 | Catalog | Category, variant, price and condition filters work |
| FR-04 | Sellers | Seller profile, onboarding and storefront |
| FR-05 | Listing studio | Authorized sellers create and edit listings with original photos |
| FR-06 | Condition | Measurements and defect evidence visible |
| FR-07 | Reconstruction | Async generation job, retry and seller review |
| FR-08 | Viewer | Photos remain available; approved GLB rotates/zooms/resets |
| FR-09 | Inventory | Unique and multi-unit stock; no overselling |
| FR-10 | Discovery | Search, filters, wishlist and collections |
| FR-11 | Visual search | Image similarity results evaluated on test set |
| FR-12 | Bargaining | Server enforces seller floor and offer expiry |
| FR-13 | Cart | Stock and price revalidated |
| FR-14 | Checkout | Sandbox success/failure, idempotent order creation |
| FR-15 | Orders | Buyer/seller order history and status transitions |
| FR-16 | Reputation | Reviews restricted to eligible completed orders |
| FR-17 | Disputes | Evidence and admin resolution |
| FR-18 | Admin | Role-restricted moderation and audit |
| FR-19 | AI governance | Quotas, status, failure and cost monitoring |
| FR-20 | Analytics | Seller/admin metrics from actual records |

Detailed acceptance criteria are proposed, not tested. Legacy KYC, GPS, regional languages, escrow details and other unapproved scope revisions remain pending review. No real funds or real identity documents required for demo. See [academic report](https://docs.google.com/document/d/1vZwHrRO3UNTVytbJAdchogMtdwzQo2b3ahRUq_8RxS8/edit).

## Phase 5 frontend progress — 2027-01-02

| Requirement | Local prototype status | Remaining |
|---|---|---|
| FR-02 | Four new and four pre-loved samples | Live inventory and equal visibility review |
| FR-03 | Category, collection/condition, max-price and sorting | Variants, live API and pagination |
| FR-06 | Illustrative condition notes and specs | Seller measurements and defect evidence |
| FR-08 | Photo, crop, zoom and labeled 3D concept | Actual GLB viewer and seller approval |
| FR-10 | Text search, URL filters, visit-only saves | Account-backed wishlist and live data |
| FR-13 | Visit-only demo bag and subtotal | Server stock/price validation |

No requirement is fully accepted as a production implementation on this evidence alone.

## Phase 6 requirement progress — 2027-01-02

FR-01: Registration, sign-in, confirmation callback, recovery and session-protected account/profile implementation connected to hosted Supabase. Owner-only profile isolation and guest denial tested. Positive email confirmation, signed-in profile/persistence and recovery acceptance require real authorized inbox testing. FR-04: buyer/seller account preference and guidance implemented; storefront, seller listing workflows and server-side seller capabilities remain planned. No administrative roles granted. Language support: English and Urdu core controls/help/forms; full translation and other languages pending.

## Phase 7 — Seller Studio

Seller listing lifecycle and original photo management are implemented for the pilot (draft, publish, unpublish, archive, owner preview). Public dynamic seller inventory is implemented; authenticated positive acceptance remains pending. Condition report is seller-entered; AI condition analysis, order/payment workflows, moderation and persistence of saved items remain planned.

## Phase 8 — AI 3D visualization

FR-08 actual GLB viewer and seller approval implemented for pilot; one-job worker and free adapter implemented, but fresh authenticated end-to-end generation remains an acceptance gate.

## Phase 9 — Commerce progress (2027-01-02)
- FR-09: atomic stock decrement and automatic sold-out archival implemented and rollback-tested.
- FR-10: persistent account wishlist for published listings; sample saves remain separate.
- FR-13/14: account cart, estimated price and sandbox order creation with server-side stock/price checks and idempotency; no real payments or payment-provider failure simulation.
- FR-15: participant-only order history and authorized sequential status changes.
- Authentication: email OTP code UI and server actions implemented. Hosted template, authenticated delivery testing and official WhatsApp integration pending.

### Phase 9 refinement — verified configuration and remaining gates
The compact guest/authenticated navigation and branded OTP template are implemented. New authenticated OTP receipt, seller upload, actual free GPU generation and buyer order completion still need an authorized inbox and test listings. Credential input now uses a shell-independent hidden prompt; rotate exposed credentials before testing.
