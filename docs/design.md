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

> **Status:** editable Figma v0.1 created for review (23 desktop, 14 mobile and 1 tablet frame). Native prototype wiring pending; design not yet approved or implemented. See [design system](design-system.md).

## Proposed palette

![Proposed creative palette](assets/palette.svg)

## Details

User references: Aevon (editorial photography and serif headlines), Ropero (fashion compositions), Beauty (bright bento layout and oversized sans-serif type), Mixaco (playful stickers and contrasting color blocks). These are inspiration, not templates to copy. Equal prominence for Shop New and Shop Pre-loved; 3D is a clear product-level optional interaction.

Proposed tokens: electric violet #7955ED, aqua #83DDE0, coral pink #F48DA9, acid lime #D5EF83, cream #FAFAF7, ink #18181B. Validate WCAG contrast before approval; use ink on light accents and accessible text/button variants. Proposed Figma type pairing: Plus Jakarta Sans for UI and DM Serif Display for editorial headings. Deep violet #5431C5 for primary controls; use semantic roles and contrast-tested pairs. See the [design-system review](design-system.md). Phosphor as single icon family; consistent weights, labeled controls, original SVG illustrations and restrained stickers. Motion: 120–180ms controls, 200–300ms overlays, purposeful feedback, reduced-motion support; avoid heavy animation in checkout. Responsive grid, keyboard navigation, loading/error/empty states and lazy-loaded 3D assets.

Screens: homepage, new/pre-loved catalogs, search, product 2D/3D, seller storefront, wishlist, cart/checkout, orders, seller studio/dashboard, admin/moderation. Figma design system and screen approval precede production code. Canva for presentation and visual concepts. A first visual concept and responsive screen set now exist; user approval is still required. The prototype wiring attempt was blocked by Figma Starter MCP rate limits. No paid plan or AI credits used.

## 3D experience constraints from research

[Measured feasibility evidence](ai-research.md#free-alternative-and-viewer-compatibility--2026-12-30)

| Buyer product detail | Seller studio |
| :--- | :--- |
| Original photo gallery first; 2D / 3D toggle only when an approved model exists. | Optional Generate 3D action with consent and estimate; never block publishing 2D. |
| Lazy-load GLB on interaction; poster, loading progress, reset/zoom/rotate and accessible control labels. | Queued → generating → preview → approve/reject; recoverable quota/error state. |
| Permanent “AI-generated approximation” label and direct original condition photos. | Compare model with originals; reject distorted geometry, wrong logos/materials or misleading condition. |
| Keep 2D usable if low memory, slow network, WebGL failure or reduced-motion settings. | Record provider/version, input hash, generated asset, review decision and error details. |

These are design acceptance constraints, not approved visual mockups or implemented functionality.
