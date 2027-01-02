# Thrift Hub design system — marketplace 2.0 foundation

[Project hub](../README.md) · [Experience design](design.md) · [Open editable Figma file](https://www.figma.com/design/Jsxt4kR1EvNfP20tQ2J1lw)

> **Historical Figma v0.1 review, 2026-12-30.** 23 desktop frames, 14 mobile frames, 1 tablet frame, 52 Figma variables, 9 text styles and reusable component families were created. Native click-through wiring is pending because Figma Starter reached its MCP allowance. No paid tooling in that review. The approved v2 foundation is documented below.

## Visual identity — approved foundation (2027-01-02)

![Marketplace 2.0 palette](assets/palette.svg)

The approved commercial palette supersedes the earlier violet/aqua/pink Figma v0.1 draft. The new Figma file is blank due to the Starter integration limit; the separate local design package is a review artifact, not a native Figma prototype. The application source of truth is `apps/web/src/styles/theme.css`.

| Role | Token | Color |
| --- | --- | --- |
| Canvas | canvas | `#F6F0E5` |
| Primary action / forest | brand | `#173E32` |
| Highlight / lime | highlight | `#C8F36B` |
| Expressive accent / coral | accent | `#FF694A` |
| Text / ink | ink | `#20221F` |
| Accessible coral text / control | accent-strong | `#A13928` |

Use white on forest, ink on cream/lime/coral, and the darker coral variant for small text on cream or white text on colored controls. Use semantic tokens rather than literal hex values; artwork may retain image-specific colors. Calculated contrast ratios: white/forest 11.85:1, ink/cream 14.13:1, ink/lime 12.59:1, ink/coral 5.63:1, dark coral/cream 5.91:1. These token pairs pass the 4.5:1 normal-text threshold; component-level accessibility review remains required.

| Type | Font | Desktop size / line height (target) |
| --- | --- | --- |
| Editorial hero | Space Grotesk | 72/76; mobile 44/48 |
| Major heading | Space Grotesk | 48/54 |
| Section / card heading | Space Grotesk | 32/40; 24/32 |
| Body / control | Manrope | 16/24; 14/20 |
| Urdu / RTL | Noto Nastaliq Urdu | Script-appropriate spacing |

Typography uses Next.js font optimization and variable Latin fonts. Urdu fallback and direction-sensitive typography are preserved; full localization is not implemented. Phosphor remains the single icon family. Shared radius and motion tokens live alongside semantic colors.

## Shared UI — button foundation

- `apps/web/src/components/ui/button.tsx`: native button for actions; defaults to `type="button"`, accepts native attributes including `disabled` and `aria-pressed`.
- `apps/web/src/components/ui/button-link.tsx`: native anchor for hash links and external protocols (use Next Link for internal page navigation).
- `apps/web/src/components/ui/button-variants.ts`: shared appearance types and class helper.
- `apps/web/src/styles/buttons.css`: primary (forest), highlight (lime), dark (ink), and toggle (dark-panel pressed state); default and compact sizes; semantic color, hover, press, disabled, and reduced-motion rules.

The homepage hero, seller CTA and 2D/3D preview toggle use these primitives. All five rendered controls measured at least 44 px high across 320, 390, 768, 1024 and 1440 px in a production-browser smoke test. Preview selection updates `aria-pressed` and the lime state; existing links retain their destinations. Reduced-motion mode removes CSS transition duration. Disabled state is defined but not used by these homepage controls. Full keyboard and visual accessibility review remains open.

## Shared UI — cards, search, feedback and overlays

| Primitive | File in `apps/web/src/components/ui/` | Current usage |
| --- | --- | --- |
| Card | `card.tsx` | Drop cards: rounded surface, focus-within border, pointer-only lift |
| Badge | `badge.tsx` | Listing labels, preview mode, explicitly demo condition scores |
| IconButton | `icon-button.tsx` | 44 px save/unsave and drawer close controls, required accessible label |
| Input | `input.tsx` | Search input, embedded shell, native attributes and invalid/disabled states |
| Skeleton | `skeleton.tsx` | Deferred search rendering only; no artificial timeout; bounded shimmer |
| StatusMessage | `status-message.tsx` | Search empty state; polite status / error alert API |
| Dialog | `dialog.tsx` | Native modal mobile drawer, centered variant available for future features |
| MotionProvider | `motion-provider.tsx` | Existing Motion animations honor user reduced-motion preference |

Shared CSS lives in `apps/web/src/styles/primitives.css` and `buttons.css`. Motion uses existing tokens: 120 ms press, 180 ms hover/arrow feedback, 240 ms drawer entrance, 320 ms product illustration lift. Pointer-only card effects, 44 px save targets, logical RTL placement, smooth anchor scrolling and reduced-motion CSS preserve usability. The drawer uses native modal behavior, Escape/backdrop dismissal and focus restoration; closing is deliberately immediate. Small screens below 360 px use one product column.

The save interaction is page-local demo state, not a backend wishlist. Product imagery, prices and condition scores remain sample data; seller verification and AI score labels are not represented as live results. Search still filters the existing sample catalog. Future route navigation, persistence, actual AI/3D, real inventory and service integrations are separate milestones.

**Verified 2027-01-02:** lint, type-check and production build passed. Headless Chrome confirmed no page-level overflow at 320, 390, 768, 1024 and 1440 px; four save targets measured 44 px; save toggled its pressed state and brand fill; desktop/mobile search accepted keyboard input and showed suggestions/empty states; native drawer opened, contained focus, closed via Escape/backdrop and desktop resize, restored trigger focus, and supported RTL at 320 px. Reduced motion removed card transitions and smooth scrolling; earlier button test confirmed transition duration zero. Skeleton is connected to actual deferred state, but the small catalog resolves too fast to reliably observe it in the smoke test. Centered modal, invalid/disabled input and error feedback variants have no current consumer; integration and visual/accessibility review remain pending.

## Phase 4 — editorial homepage and interaction detail

The existing homepage has been replaced with a distinct commercial marketplace experience using the approved palette and fonts. Six locally stored original concept photographs from the earlier Marketplace 2.0 package replace product icons. No protected stock photograph fetch or new package is required. New and pre-loved paths have equal visual and functional weight.

| Interaction | Implemented behavior |
| --- | --- |
| Shared segmented control | Instance-scoped spring layout indicator tracks Buy/Sell, condition filter and photo/3D concept selection; pressed state is semantic |
| Navigation category | Sliding coral underline, progressive hover state, crossfade preview, Escape dismissal, actual sample-category filter |
| CTA and buttons | Subtle highlight sweep, directional arrow movement, hover translation and press feedback; no endless decoration |
| Product card | Pointer-only lift, image movement, local saved state survives condition filters; accessible pressed labels |
| Filter and search | Short content crossfade, real result count, clear/empty state, search-to-card focus and scroll |
| Mobile menu and shopping bag | Native modal focus, backdrop/Escape dismissal; language menu closes outside or with Escape; 44 px mobile menu and bag targets |
| Guides | Animated controlled accordion with semantic expanded state, seller-guide deep link |
| Site tour | Six steps with progress, target highlight, smooth scrolling, Back/Next/Finish, optional dismissal/replay, browser-local preference |
| Reduced motion | Existing Motion provider plus CSS disables new spatial motion; segmented switch instant, normal content remains visible |

Hero action reveal is 400 ms, guide/tour transitions 240 ms, product filter crossfade 180 ms, card/image feedback 180–320 ms. Motion is tied to action or section entry, not infinite loops. The tour is nonmodal and does not force a user through a checklist; its launcher stays available.

Verified on local production build with Chrome at 320, 390, 768, 1024 and 1440 px. See [testing](testing.md). Visual desktop/mobile screenshots reviewed; full WCAG audit, device and performance measurements remain open.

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
    classDef entry fill:#173E32,color:#FFFFFF,stroke:#102E25
    classDef art fill:#FF694A,color:#20221F,stroke:#A13928
    classDef tech fill:#C8F36B,color:#20221F,stroke:#246344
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
- [x] Headless Chrome production homepage smoke test at 320, 390, 768, 1024, 1440 px: no page-level horizontal overflow; font styles confirmed; Urdu/RTL selection checked at 320 px.
- [ ] Full visual review and keyboard, zoom, focus, reduced-motion and touch-target testing across interactions and future screens.
- [ ] Conduct a small matched-task usability study (e.g., 5–8 consenting participants): find new/pre-loved product, interpret condition/3D label, make offer, publish 2D versus generate/reject model. Record success, time, errors, satisfaction and qualitative observations; no invented results.
- [x] Approve revised palette and typography; implement centralized design foundation.
- [ ] Review existing UI and implement remaining feature screens in focused commits.

Proposed engagement: concise editorial landing, equal pathways, curated collections, wishlist, useful comparison cues, transparent price/condition, visual search, meaningful progress and feedback. No fake urgency, dark patterns, invented reviews, or unsupported sustainability claims. App/PWA decision is deferred.

### Evidence and research

- [Baymard: product lists](https://baymard.com/ecommerce-design-examples/37-product-list-category) and [mobile product pages](https://baymard.com/mcommerce-usability/benchmark/mobile-page-types/product-page): clear decision information, filters, original gallery.
- [WCAG 2.2](https://www.w3.org/WAI/WCAG22/quickref/): contrast, target sizing, keyboard focus and motion. 44 px is the project design target; WCAG minimum target size generally 24 CSS px with exceptions.
- [Material Design motion](https://m3.material.io/styles/motion/easing-and-duration): coherent duration/easing, purposeful transitions.
- [Web Vitals](https://web.dev/articles/vitals): target p75 LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1; measure after implementation, not a current achievement.
- [Figma Auto Layout](https://help.figma.com/hc/en-us/articles/360040451373-Guide-to-auto-layout-in-Figma): adaptable components.
- [Figma Education](https://help.figma.com/hc/en-us/articles/360041061214-Figma-for-Education-eligibility-application-and-verification) and [MCP access limits](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/): verify university eligibility before considering any paid plan. No subscription or AI credits used.

## Phase 5 — Cross-route composition

- Shared semantic forest/cream/lime/coral tokens, Space Grotesk/Manrope/Noto Urdu fonts and existing UI primitives; modular feature styles for catalog, detail, cards and shared navigation/footer.
- Navigation microinteractions: spring sliding route/hover markers, caret rotation, subtle mega panel entrance/crossfade, directional link motion, responsive focus/press feedback. Catalog updates animate briefly without hiding content; product detail crop/tilt and native dialogs have reduced-motion alternatives.
- Filter controls carry pressed states; fieldsets and landmarks provide context; search, bag, gallery and filters expose descriptive labels. Touch controls stay visible on mobile. RTL layout support is retained, not full translation.
- Saved and demo bag state share a root client provider and reset on full reload. Catalog filter/sort/search state is in URL query parameters; no API, persistent storage or checkout. All product descriptions and condition details are illustrative.

## Phase 6 — Account and help composition

Auth and help pages reuse forest/cream/lime/coral, Space Grotesk/Manrope and Noto Nastaliq Urdu. Radio-card selection, password reveal, form focus, progress feedback, animated topic accordions, navigation spotlight and photographic search suggestions follow reduced-motion preferences. English/Urdu core navigation, help/rules, auth fields, hero and catalog controls switch using a local locale provider and a persisted preference; Urdu uses RTL. Other language entries are disabled/coming soon. Product content and some long-form text still need translation; do not claim full localization.

## Phase 7 — Seller Studio

Seller workspace reuses existing theme tokens, shared controls and focus-visible states. Contextual guide uses a measured, viewport-clamped arrow panel and route-specific content. Urdu translations cover seller controls and new feedback; user content remains original.

## Phase 8 — AI 3D visualization

Phase 8 uses a forest segmented view toggle, radial cream 3D stage, actual progress and neutral skeleton, status iconography and reduced-motion support.

## Compact navigation refinement
The approved original upper navigation is retained for every visitor, including authentication pages. Only the lower mega-category navigation is conditional: it mounts after Supabase verifies an email-confirmed user. Guests find categories through Explore or the existing mobile menu, while signed-in customers get the original lower category rail and desktop previews plus account wishlist/cart/order links. The original responsive breakpoints are preserved. Auth forms retain the refined mobile form-first layout; favicon uses the existing marketplace brand logo.
