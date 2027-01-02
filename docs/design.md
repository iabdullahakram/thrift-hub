# Creative editorial commerce — design direction

[Project hub](../README.md) · [Requirements](requirements.md) · [Design system & UI review](design-system.md) · [Figma design](https://www.figma.com/design/Jsxt4kR1EvNfP20tQ2J1lw)

## Experience map

```mermaid
flowchart LR
 H["Homepage"] --> N["Shop new"]
 H --> P["Shop pre-loved"]
 N --> D["Product detail"]
 P --> D
 D --> V["2D / 3D"]
 D --> C["Checkout"]
```

> **Status:** Earlier Figma v0.1 is a historical draft; the marketplace 2.0 color and typography foundation was approved on 2027-01-02. Native prototype wiring remains blocked by the Starter integration limit. The revised editorial homepage is implemented locally. Remaining marketplace screens and native Figma handoff are pending.

## Approved commercial foundation

![Marketplace 2.0 palette](assets/palette.svg)

Forest, cream, lime, coral and ink; Space Grotesk headings, Manrope UI and Noto Nastaliq Urdu. See [design system and semantic tokens](design-system.md). Maintain equal prominence for new and pre-loved products, purposeful micro-interactions, original product imagery and optional 3D inspection. Use existing Phosphor and Framer Motion. No new routes or AI/commerce implementation in this phase.

## Implemented homepage — Phase 4 (2027-01-02)

- Editorial split hero with original generated concept product photographs, equal new/pre-loved collection tiles, and a filterable four-item sample showcase.
- Shared sample catalog powers search and category discovery; search results reset the filter and move keyboard focus to the selected card. Empty categories are explicitly empty, not broken links. Shopping bag opens an honest empty preview.
- Product lab offers photo and 3D-concept modes; the latter is a labeled photo simulation, not a mesh. Buyer/seller guides, planned trust features, seller CTA and footer are in-page destinations.
- Nonmodal welcome tour highlights six real sections, offers Back/Next/Finish and dismissal, remembers completion in local storage, supports replay, and does not block normal shopping.
- Reused six generated JPEGs from the earlier local Marketplace 2.0 design deliverable. These are illustrative, not inventory or real condition evidence. Images are local and use Next Image sizing; hero image preloaded, below-fold images lazy by default.

See [design system](design-system.md) for interaction specifications and [testing](testing.md) for the observed browser checks. Final production inventory and all marketplace operations are separate work.

## 3D experience constraints from research

[Measured feasibility evidence](ai-research.md#free-alternative-and-viewer-compatibility--2026-12-30)

| Buyer product detail | Seller studio |
| :--- | :--- |
| Original photo gallery first; 2D / 3D toggle only when an approved model exists. | Optional Generate 3D action with consent and estimate; never block publishing 2D. |
| Lazy-load GLB on interaction; poster, loading progress, reset/zoom/rotate and accessible control labels. | Queued → generating → preview → approve/reject; recoverable quota/error state. |
| Permanent “AI-generated approximation” label and direct original condition photos. | Compare model with originals; reject distorted geometry, wrong logos/materials or misleading condition. |
| Keep 2D usable if low memory, slow network, WebGL failure or reduced-motion settings. | Record provider/version, input hash, generated asset, review decision and error details. |

These are design acceptance constraints, not approved visual mockups or implemented functionality.

## Phase 5 — Marketplace discovery and product inspection

Buyer journey: Discover → Explore (shareable query/filter URL) → Product detail → visit-only saved finds or demo bag. The shared header exposes catalog, guide and seller links, category previews, search and bag at every route. On mobile, a scrollable category rail, always-visible search and modal navigation/filter drawers replace the desktop mega panel.

The catalog uses a forest editorial banner, cream filter surface, lime active controls and photography-first cards; the detail page pairs an immersive image panel with clear price, sample seller, action feedback and condition/specification report. The optional headphone 3D mode is explicitly a photo simulation, not a generated mesh. No sample seller, condition or stock is verified.

## Phase 6 — Authentication and navigation confidence

Journey: sign in / register (buyer or seller preference) → confirm email → account and profile settings; forgot/reset password → authenticated password update. Account UI uses product photography, clear mode choices, labeled fields, reveal-password control and pending/feedback states. The help centre provides animated expandable navigation, buying, selling, account security, accessibility and AI guidance, plus marketplace rules and a verified project link. The global navigation tour only highlights search, categories, language, account/menu, help and footer; it is replayable across routes. Homepage hero top spacing reduced. Search now uses product photo suggestions and actual collection/help destinations, with future visual search clearly labeled.

## Phase 7 — Seller Studio

Phase 7 includes a forest/cream seller workspace, status panels, photo gallery, and contextual anchored onboarding. The guide selects actual visible route controls with an arrow, scroll tracking, mobile fallback and reduced-motion support.

## Phase 8 — AI 3D visualization

Phase 8 adds a consent form, status stages, ready-model inspection, seller approval and photograph-first 2D/3D toggle. Forest/cream/lime, Urdu and reduced motion are retained. No generated mesh is presented as verified condition evidence.
