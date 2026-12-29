# Creative editorial commerce — design direction

[Project hub](../README.md) · [Requirements](requirements.md) · [Design](design.md)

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

> **Status:** proposed design / requirements; not verified implementation.

## Proposed palette

![Proposed creative palette](assets/palette.svg)

## Details

User references: Aevon (editorial photography and serif headlines), Ropero (fashion compositions), Beauty (bright bento layout and oversized sans-serif type), Mixaco (playful stickers and contrasting color blocks). These are inspiration, not templates to copy. Equal prominence for Shop New and Shop Pre-loved; 3D is a clear product-level optional interaction.

Proposed tokens: electric violet #7955ED, aqua #83DDE0, coral pink #F48DA9, acid lime #D5EF83, cream #FAFAF7, ink #18181B. Validate WCAG contrast before approval; use ink on light accents and accessible text/button variants. Existing Plus Jakarta Sans/Inter are candidates; editorial serif for display only may be evaluated. Phosphor as single icon family; consistent weights, labeled controls, original SVG illustrations and restrained stickers. Motion: 120–180ms controls, 200–300ms overlays, purposeful feedback, reduced-motion support; avoid heavy animation in checkout. Responsive grid, keyboard navigation, loading/error/empty states and lazy-loaded 3D assets.

Screens: homepage, new/pre-loved catalogs, search, product 2D/3D, seller storefront, wishlist, cart/checkout, orders, seller studio/dashboard, admin/moderation. Figma design system and screen approval precede production code. Canva for presentation and visual concepts. No final palette, font or screen approval yet.
