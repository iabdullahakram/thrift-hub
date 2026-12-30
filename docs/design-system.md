# Thrift Hub design system — v0.1 review

[Project hub](../README.md) · [Experience design](design.md) · [Open editable Figma file](https://www.figma.com/design/Jsxt4kR1EvNfP20tQ2J1lw)

> **Draft for design approval, 2026-12-30.** 23 desktop frames, 14 mobile frames, 1 tablet frame, 52 Figma variables, 9 text styles and reusable component families were created. Native click-through wiring is pending because Figma Starter reached its MCP allowance. No production UI changes or paid tooling.

## Visual identity

![Creative editorial palette](assets/palette.svg)

| Role | Token | Usage |
| --- | --- | --- |
| Background / ink | `#FAFAF7` / `#18181B` | Calm base, readable type |
| Brand / functional action | `#7955ED` / `#5431C5` | Brand expressions / primary controls |
| New / pre-loved | `#83DDE0` / `#F48DA9` | Equal, labeled discovery pathways |
| 3D / feature emphasis | `#D5EF83` | Optional 3D and positive highlights |
| Muted text / divider | `#52525B` / `#D4D4D8` | Secondary copy / nonessential separators |

Calculated WCAG contrast ratios (sRGB, normal text ≥ 4.5:1): white on deep action 8.01:1; ink on cream 16.94:1; ink on aqua 11.29:1; ink on coral 7.79:1; ink on lime 13.92:1; muted on white 7.73:1. These pairs pass; they are not a complete accessibility audit. Do not convey state through color alone.

| Type | Font | Desktop size / line height |
| --- | --- | --- |
| Editorial hero | DM Serif Display | 72/76; mobile 44/48 |
| Major heading | DM Serif Display | 48/54 |
| Section / card heading | Plus Jakarta Sans Bold | 32/40; 24/32 |
| Body / control | Plus Jakarta Sans | 16/24; 14/20 |
| Supporting caption | Plus Jakarta Sans | 12/18 |

Spacing: 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80 px. Radii: 8, 12, 16, 24, 32 and pill. Use semantic color, type and spacing tokens; do not scatter raw hex values or arbitrary gaps. **Phosphor regular** icons, 20–24 px visual glyph and labeled 44 px hit target. No emoji in primary controls. Desktop and mobile mockups share the same tokens and local components; future native app is out of scope.

## Responsive layout

| Viewport | Layout |
| --- | --- |
| 320–359 px | One product column when two would squeeze labels/controls |
| 360–639 px | Two flexible product columns; stacked hero and detail; mobile navigation/filter controls |
| 640–1023 px | Two or three columns as available space permits; tablet navigation; desktop sidebar collapses |
| ≥1024 px | Three or four columns with flexible grid and filters; side-by-side product gallery/details |
| 1440 px reference | 48 px page gutters, 24–32 px section gaps |

Use CSS grid minmax, fluid widths, aspect-ratio and responsive image sizes; no fixed viewport-height shopping pages. Figma uses Auto Layout for related content; 390, 768 and 1440 px samples are visual references, not real-browser responsive test evidence. Avoid horizontal scrolling at 320 px and ensure focus is not hidden by sticky headers or bars.

## Motion and interaction rules

| Interaction | Duration | Behavior |
| --- | --- | --- |
| Button press / release | 120 ms | Small scale (0.98) and color change; immediate feedback |
| Hover / icon feedback | 180 ms | Color/opacity; optional 2 px card lift on pointer devices only |
| Drawer/modal / 2D–3D | 240 ms | Ease-out translate or crossfade; keep focus, scroll context and media bounds |
| Editorial reveal | 320 ms | Single entrance, subtle opacity/translate; no scroll hijacking |
| Loading | As required | Stable skeleton, honest progress/indeterminate, accessible status; no artificial delay |
| Error / success | 120–180 ms | Inline message plus icon; never block correction or hide error |

Use CSS transitions for simple states and existing Framer Motion for coordinated layout/overlays after approval. Prefer transform/opacity. No forced parallax, looping decorative animation, autoplay 3D or animated checkout distractions. Respect `prefers-reduced-motion`: remove spatial movement, auto rotation and stagger; use instant or short opacity feedback. Motion must communicate state, not make every button bounce.

## Experience map

```mermaid
flowchart LR
    H["Home"] --> N["Shop new"]
    H --> P["Shop pre-loved"]
    N --> D["Product detail"]
    P --> D
    D --> V["2D / optional approved 3D"]
    V --> C["Bag"]
    C --> T["Sandbox checkout"]
    D --> O["Optional offer"]
    T --> S["Test order confirmation"]
    C --> F["Recoverable failure"]
    B["Seller dashboard"] --> L["Create listing"]
    L --> G{"Generate 3D?"}
    G -->|No| I["Publish 2D"]
    G -->|Yes| R["Compare original + AI model"]
    R -->|Approve| A["Publish 2D + 3D"]
    R -->|Reject or unavailable| I
    classDef entry fill:#83DDE0,color:#18181B,stroke:#168082
    classDef art fill:#F48DA9,color:#18181B,stroke:#A61B35
    classDef tech fill:#D5EF83,color:#18181B,stroke:#859C39
    class N entry
    class P,O art
    class V,G,R tech
```

## Figma review coverage

| Page | Created |
| --- | --- |
| [Foundations & components](https://www.figma.com/design/Jsxt4kR1EvNfP20tQ2J1lw?node-id=3-2) | Color/spacing/radius variables, type styles, button and product card variants, filter/search, Phosphor icons |
| [Desktop](https://www.figma.com/design/Jsxt4kR1EvNfP20tQ2J1lw?node-id=4-65) | 23 frames: home, all/new/pre-loved catalog, product photo/3D, bag, checkout/success/failure, offer/sent, seller dashboard/listing/optional generation/review/2D publish, admin, auth/account/saved, visual search, storefront/order-history example and new product details |
| [Mobile & tablet](https://www.figma.com/design/Jsxt4kR1EvNfP20tQ2J1lw?node-id=6-761) | 14 mobile and one tablet: home/catalog, filter, 2D/3D, checkout, bag, offer, generation, visual search, collection/new detail and confirmation |

The original chair/headphone demo photographs and an actual rendered SF3D chair are research-only sample imagery, not real listings. Replace with rights-cleared inventory before a public release; labels, prices and seller data are fictional. Figma 3D is a static preview, not live WebGL. The actual viewer exists in the separate earlier research lab.

## Approval and implementation gates

- [ ] Review desktop home, 390 px home, 2D/3D product, seller review and checkout in Figma.
- [ ] Finish native prototype wiring (navigation 180 ms dissolve, 2D/3D 240 ms Smart Animate); confirm action destinations, focus/scroll state, active/hover/disabled/focus-visible states. The attempted wiring call was rejected by the Starter MCP allowance.
- [ ] Verify remaining screens visually at full scale; ensure product-card variant titles/prices remain correct. Fix seller review approve action to remain disabled until checks are explicitly confirmed.
- [ ] Test real browser layouts at 320, 390, 768, 1024, 1440 px; keyboard, zoom, focus, reduced motion and touch targets; no overflow.
- [ ] Conduct a small matched-task usability study (e.g., 5–8 consenting participants): find new/pre-loved product, interpret condition/3D label, make offer, publish 2D versus generate/reject model. Record success, time, errors, satisfaction and qualitative observations; no invented results.
- [ ] Approve design direction, then implement design tokens, foundations and feature UI in existing Next.js workspace in focused commits.

Proposed engagement: concise editorial landing, equal pathways, curated collections, wishlist, useful comparison cues, transparent price/condition, visual search, meaningful progress and feedback. No fake urgency, dark patterns, invented reviews, or unsupported sustainability claims. App/PWA decision is deferred.

### Evidence and research

- [Baymard: product lists](https://baymard.com/ecommerce-design-examples/37-product-list-category) and [mobile product pages](https://baymard.com/mcommerce-usability/benchmark/mobile-page-types/product-page): clear decision information, filters, original gallery.
- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/): contrast, target sizing, keyboard focus and motion. 44 px is the project design target; WCAG minimum target size generally 24 CSS px with exceptions.
- [Material Design motion](https://m3.material.io/styles/motion/easing-and-duration): coherent duration/easing, purposeful transitions.
- [Web Vitals](https://web.dev/articles/vitals): target p75 LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; measure after implementation, not a current achievement.
- [Figma Auto Layout](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma): adaptable components.
- [Figma Education](https://help.figma.com/hc/en-us/articles/360041061214-Figma-for-Education-eligibility-application-and-verification) and [MCP access limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/): verify university eligibility before considering any paid plan. No subscription or AI credits used.
