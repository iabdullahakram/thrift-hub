# Changelog

## 2027-01-02 — AI worker credential diagnostics
- Added hidden-input read-only checks for Supabase job-table access and Hugging Face identity, plus sanitized gateway errors. No job is claimed and no inference quota is consumed by the check; live credentials and fresh reconstruction still require local verification.

## 2027-01-02 — Restore approved session-gated navigation
- Restored the approved upper navbar styling on guest, auth and account pages; only the original lower mega-category bar is conditionally mounted after a server-verified, email-confirmed login. Updated contextual guidance and guest regression checks. No other interface or feature changes.

## 2027-01-02 — Compact navigation and credential setup refinement
- Replaced the permanent category rail with a compact toolbar and accessible category drawer. Session-verified navigation distinguishes real account commerce from the guest sample experience; auth screens prioritize forms and translated titles. Converted existing brand artwork into a multi-size favicon.
- Verified hosted email OTP template and saved branded subject. Replaced Bash-specific secret prompts with a shell-independent local worker launcher; actual email delivery and fresh reconstruction remain pending.

## 2027-01-02 — Commerce and email OTP (Phase 9)
- Added persistent wishlist, account shopping bag, quantity editing, atomic idempotent sandbox checkout, stock exhaustion and participant-scoped order history/status transitions. Hosted rollback smoke verified these boundaries. Sample products remain visit-only.
- Added passwordless email code route with English/Urdu controls and honest WhatsApp pending state; hosted OTP template, authorized email delivery and official WhatsApp sender are pending. No new dependencies or paid services.

## 2027-01-02 — AI-powered 2D to 3D visualization (Phase 8)
- Added consented reconstruction queue, private GLB storage, bounded Python worker and free Stable Fast 3D provider adapter, with manual validated SF3D/InstantMesh import. Seller reviews and approves models; buyers have optional lazy WebGL orbit, zoom, reset, rotation and loading/failure fallback.
- Applied RLS migration, verified ownership/publication and existing genuine GLBs. Worker unit tests and production real-GLB viewer smoke (lazy transfer, orbit, five viewport widths, 2D return) passed. New authenticated GPU generation and seller upload/approval acceptance require local secrets and confirmed seller; no paid resources or published research binaries.

## 2027-01-02 — Seller Studio and contextual marketplace guidance (Phase 7)
- Added protected studio, draft creation, inventory management, original photo uploads, private owner preview, publication, unpublication and archival. Published seller listings now feed home and catalog separately from concept inventory.
- Applied listing and private media RLS migration; seller ownership, publication readiness and upload restrictions enforced. Added rollback-only RLS checks and documented positive authenticated browser acceptance separately.
- Replaced corner-only navigation guidance with route-sensitive, target-anchored arrow panels; expanded Urdu home, catalog, seller labels and status messages. No dependency changes or paid resources.

## 2027-01-02 — Authentication, accounts, guidance and Urdu interface (Phase 6)
- Connected the authorized free Supabase Mumbai project. Added pinned Supabase SSR and JavaScript clients, session cookie refresh proxy, email/password registration and login, confirmation callback, password reset, server-verified profile/account page and sign-out. Buyer and seller are self-selected account preferences, not elevated privileges.
- Applied the owner-only profile migration and verified rollback-only RLS checks; no service-role key, real customer data or paid provisioning. Hosted Auth settings confirm email registration and confirmation requirement. Public transactional email delivery and successful confirmation/password recovery need authorized inbox testing and production SMTP configuration.
- Added help centre, marketplace rules, project GitHub connection, navigation-specific animated tour, compact homepage hero, photographic search suggestions, account indicator and mobile account links. English and Urdu core controls/help/forms translated and locale preference retained; other languages are disabled as coming soon. Detailed listing descriptions and some copy remain English.
- Lint, type-check, build and all three browser smoke suites passed; RLS test passed, security/performance advisors returned no lints, and no synthetic records persist. Recorded verification and limitations in docs/testing.md and docs/authentication.md.

## 2027-01-02 — Marketplace catalog, product detail and navigation (Phase 5)
- Added /explore with URL-based search, condition/category/price/saved filters, sorting, empty states, loading skeleton and a mobile filter drawer. Eight concept listings preserve equal new and pre-loved representation.
- Added eight /product/[id] routes, metadata, breadcrumbs, photo crop/enlarge, labeled headphone 3D photo simulation, sample condition report, related finds and visit-only bag/saved actions. Shared data, cards, root provider and footer connect the homepage and marketplace.
- Replaced the legacy navbar with route-aware primary links, global catalog search, animated category rail, photograph-led mega previews, mobile search and menu, saved count and demo bag drawer. Existing theme, typography and Urdu/RTL switch retained.
- No new dependencies, live inventory, persistent wishlist, GLB viewer, checkout or Git push. Lint, type-check, production build and both updated Chrome smoke suites passed; five viewport widths, RTL and reduced motion verified. Desktop catalog/detail and mobile catalog inspected. Local verification recorded in docs/testing.md.

## 2027-01-02 — Editorial marketplace homepage and first-visit guided tour
- Replaced the old homepage with the approved commercial identity: photographic asymmetric hero, equal new/pre-loved collections, four sample product cards with real filters and retained local saves, product lab, educational guides, trust, seller CTA and footer. Reused six original generated concept photographs from the prior design package.
- Added shared sliding segmented controls, animated category indicator and preview, button sweep and directional feedback, guide accordion, six-step replayable onboarding with local dismissal memory, larger mobile targets and language-menu dismissal. Search/category options now resolve to actual sample items/empty states; bag opens an honest modal and guide/seller actions link to implemented content.
- Verified lint, type-check, production build, five viewport widths, actual tour/filter/search/save/preview/guide/dialog interactions, RTL, reduced motion and image loading; no runtime/HTTP errors in the tested flows. Added reproducible local smoke script and updated design/testing/folder documentation. No package changes, routes, live AI, real commerce or Git push.

## 2027-01-02 — Shared marketplace UI foundation
- Added reusable Card, Badge, IconButton, Input, Skeleton, StatusMessage, Dialog and MotionProvider primitives; integrated cards, search and mobile drawer into the existing homepage.
- Added local save/unsave feedback, directional button icon motion, pointer-only card lift, bounded loading shimmer, native modal focus behavior and RTL-aware placement. Preserved sample data and existing destinations; clarified demo scores and removed unverified seller badge.
- Removed artificial search debounce in favor of deferred rendering. Verified lint, type-check, production build, five viewport sizes, save interaction, desktop/mobile search, drawer dismissal/focus/RTL and reduced motion. No dependencies, persistence, routes or live AI/payment claims added.

## 2027-01-02 — Shared button primitives
- Added native Button and ButtonLink components with four visual variants, 44 px minimum touch targets, hover and press feedback, disabled state, and reduced-motion styling. Replaced homepage CTA and preview-toggle-specific button styles; existing destinations and preview state preserved.
- Lint, type-check and production build passed; headless Chrome verified five viewport widths without overflow, actual control heights, link destinations, pressed state, and reduced-motion transition duration. No packages or routes added.

## 2027-01-02 — Marketplace 2.0 design foundation
- Centralized semantic Tailwind v4 colors, radii and motion; migrated existing homepage and navigation color references.
- Adopted Space Grotesk and Manrope with Noto Nastaliq Urdu fallback; corrected homepage headline and metadata to reflect hybrid marketplace prototype.
- Updated design documentation, palette, README and compatibility record; clarified planned trust/payment messaging. No dependency changes or new routes.
- Baseline and final lint, type-check and production build passed. Headless Chrome confirmed fonts and RTL switching, and no page-level overflow across five viewport widths after a compact navbar fix.

## 2026-12-30 — UI/UX research and Figma review draft
- Created 38 editable desktop, mobile and tablet Figma frames and local design foundations; added research-backed design tokens, accessibility, responsive and motion rules. Native prototype wiring pending due to free-plan MCP limit; design approval and production implementation remain pending.

## 2026-12-30 — Free 3D alternative and viewer validation
- Generated an InstantMesh headphone GLB at zero spend; both research assets passed Khronos validation with zero errors and rendered/rotated in an isolated model-viewer lab. Added storage budgets and design guardrails; production code unchanged.

## 2026-12-30 — Authenticated free 3D proof of concept
- Verified a free Stable Fast 3D GLB export (873,560 bytes); recorded live TRELLIS.2 duration restriction and follow-up benchmark requirements. No subscription or production code changes.

## 2026-12-30 — Free 3D provider smoke test
- Tested anonymous hosted generation using a public chair sample; no provider returned a GLB. Documented observed errors, free-account retest and cost contingency. No paid calls, dependencies or application code changed.

## 2026-12-30 — Workspace organization
- Extracted homepage and navbar components, mock data, types and styles into feature/layout files.
- Consolidated placeholder services into API and AI-worker workspaces; reserved database and test directories.
- Moved legacy Azure/Kubernetes templates to inactive examples; local Compose bound to loopback.
- Added folder guide, stack plan, root coding rules and visual README. No dependencies upgraded or cloud resources provisioned.

[Back to project hub](README.md)

## 2026-12-29 — Requirements baseline
- Documented approved hybrid marketplace, AI/3D scope, portable architecture and sandbox payments.
- Added research, design, deployment and testing plans; explicitly separated proposed work from verified implementation.
- Added central README navigation. No application code changes.
