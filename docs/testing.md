# Testing and evidence

[Project hub](../README.md) · [Requirements](requirements.md) · [Design](design.md)

## Evidence gates

```mermaid
flowchart LR
 A["Unit"] --> B["Integration"] --> C["End to end"] --> D["Concurrency and accessibility"] --> E["Record actual evidence"]
```

> **Status:** Local homepage and marketplace frontend smoke checks; full service evidence gates remain planned. Phase 4 results below are historical; Phase 5 replaces the old search-to-card behavior with route navigation.

## Local homepage evidence — 2027-01-02

Environment: connected Ubuntu machine, existing `feat/marketplace-foundation` working tree (base 90ecdd2; uncommitted), Next.js production build, installed Google Chrome headless. No external test dependency, service provisioning or paid account.

```bash
pnpm --filter web lint
pnpm --filter web type-check
pnpm --filter web build
bash apps/web/tests/homepage-smoke.sh
```

The local smoke script creates an isolated temporary Chrome profile and loopback-only production server. Requires the installed Node runtime, Python 3, curl and Chrome (set `CHROME_BIN` for another Chromium executable). It exits nonzero on failed checks and stops its own processes. It is not yet part of remote CI.

| Test | Observed result |
| --- | --- |
| Lint / TypeScript / optimized build | Pass, exit 0 |
| First-visit welcome, all six targets, Back/Finish, replay, persistence | Pass |
| New/pre-loved and category filtering, empty/reset | Pass; two new and two pre-loved sample items |
| Save state across filters | Pass; 44 px save targets |
| Desktop and mobile search-to-card | Pass; filter resets, focus reaches the chosen card, mobile drawer closes |
| Product lab switch, guide accordion | Pass; accurately labeled photo simulation |
| Shopping bag dialog and Escape | Pass; no live checkout |
| 320 / 390 / 768 / 1024 / 1440 px | Pass; document scroll width equals client width |
| Urdu/RTL at 320 px | Pass; no overflow; full localization pending |
| Reduced motion | Pass; CSS card transition zero and scroll behavior auto |
| Local photographs | Pass; all loaded after scrolling |
| Chrome runtime exceptions / HTTP failures | None observed during these tested flows |

Desktop and mobile visual screenshots were inspected during the implementation. These are smoke checks, not a complete accessibility, device, security, usability or performance audit. No Core Web Vitals measurements or backend test claims.

## Details

The platform-level tests below are planned, not executed. Previous academic PASS and latency claims are draft placeholders, not evidence.

| Test | Acceptance target |
|---|---|
| Auth/RBAC | Unauthorized access denied |
| Catalog | New/pre-loved and filters correct |
| 3D generation | Success/failure/retry and review workflow |
| Viewer | Rotate/zoom/reset, original photos and fallback |
| Concurrency | One unique item cannot be sold twice |
| Checkout | Sandbox callbacks idempotent; failure recoverable |
| Bargaining | Floor enforced server-side |
| Visual search | Relevant results on labeled dataset |
| Accessibility | Keyboard, contrast, reduced motion; WCAG 2.2 AA target |
| Performance | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 under appropriate measurement |
| Recovery | Backup restore and redeploy demonstrated |

Record date, commit, environment, dataset, method, observed result and evidence for each run. No fabricated metrics.

## Phase 5 local verification — 2027-01-02

Run from repository root after building:

```bash
pnpm --filter web lint
pnpm --filter web type-check
pnpm --filter web build
bash apps/web/tests/marketplace-smoke.sh
bash apps/web/tests/homepage-smoke.sh
```

Marketplace smoke uses the same isolated loopback Chrome harness and covers URL-based catalog filters, numeric sorting, search, empty/reset, shared saves and bag, product and related routes, photo crop/enlarge, honest concept label, desktop mega preview, mobile filter/menu drawers, five viewport widths, RTL and reduced motion. The homepage suite is updated to the new route-aware design. No external JS test packages or paid services. Final run: lint, type-check and production build passed (exit 0); both Chrome smoke suites passed (exit 0). All eight listing routes were statically generated. Both suites recorded zero runtime exceptions or HTTP failures on tested paths. Catalog, detail and homepage had no page-level overflow at 320, 390, 768, 1024 and 1440 px. The initial 1024 px category-rail overflow was corrected and retested. Homepage tour, guides, local photographs, save target size, RTL and reduced motion were regression-tested. Desktop catalog/detail and mobile catalog screenshots were visually inspected. Full cross-browser, keyboard/accessibility, performance and service tests remain pending.

## Phase 6 authentication and guidance evidence — 2027-01-02

Run from repository root after build: bash apps/web/tests/account-help-smoke.sh, bash apps/web/tests/marketplace-smoke.sh, bash apps/web/tests/homepage-smoke.sh. Use only an authorized inbox for confirmation/recovery e2e. No real customer records were created in these tests.

Hosted Supabase Auth settings endpoint returned HTTP 200: email enabled, signup enabled, mailer_autoconfirm=false. Hosted migration 20270102015502 applied; rollback-only database/tests/account-rls.sql passed owner read/update, cross-account select/update/insert denial, invalid admin preference, anonymous and ID-change denial. Security advisor returned no lints at time of check. Browser checks include invalid sign-in generic feedback, guest account/reset redirects, password visibility, buyer/seller selection, new navigation tour, help/rules, search, RTL persistence, reduced motion and overflow at five widths. Successful signup confirmation, authenticated profile save/sign-out and recovery delivery are not verified yet. See authentication.md for the required setup.

Built-in SMTP is restricted to organization team addresses. Public signup is not production-ready. No claim of full security audit, accessibility conformance or localization completeness.

Final sequential run: ESLint (zero warnings/errors), TypeScript and optimized production build passed. All three browser suites exited 0; each recorded zero runtime or HTTP errors on the tested flows. Account/help suite checked actual pointer-open search (four photo suggestions), generic invalid sign-in, guest access denial, form interactions, tour, help, rules, persistent Urdu and five widths across seven routes. Homepage and marketplace regressions passed, including images, catalog filters, bag/saves and reduced motion. Visually inspected desktop registration, compact homepage and mobile help. Hosted security and performance advisors returned no lints; auth.users and profiles counts both zero after rollback. Positive email E2E remains pending.

## Phase 7 — Seller Studio

Phase 7: hosted rollback-only listing ownership/publication and cross-account RLS checks passed. Browser smoke coverage extends guest seller redirects, live inventory, contextual catalog tour and Urdu RTL. Confirmed seller photo round-trip remains a manual acceptance gate (see [seller studio](seller-studio.md)).

## Phase 8 — AI 3D visualization

Phase 8: hosted rollback RLS passed; six worker unit tests and both prior real GLB files passed structural checks. Production viewer fixture passed real GLB load, lazy transfer, camera orbit, five viewport widths and 2D return with no runtime exceptions. See [3D visualization](3d-visualization.md) for pending authenticated acceptance.

## Phase 9 — Commerce and OTP (2027-01-02)
Hosted rollback-only database/tests/commerce-rls.sql passed cart/wishlist owner access, idempotent checkout, stock zero, unrelated account denial and authorized status transitions. Production email OTP delivery, authenticated browser checkout and WhatsApp sender verification remain acceptance gates. No paid service or real funds.
Final Phase 9 lint, TypeScript and optimized production build passed. Isolated Chrome commerce smoke (apps/web/tests/commerce-smoke.sh) passed: login entry, OTP request form, 320/390/768/1024/1440 px overflow checks, guest cart/wishlist/order redirects, retained Urdu/RTL and zero runtime/network errors. This test does not send OTPs or purchase anything. Hosted security advisor reports one informational notice for checkout_batches: RLS enabled without policies, intentional because it is an inaccessible internal idempotency ledger with no anon/authenticated table grants.

Phase 9 refinement: lint, type-check, optimized production build and Python dependency compatibility (pip check) passed. Branded OTP template subject was saved in the authorized Supabase dashboard; actual email receipt remains pending. The favicon was encoded as multi-size RGBA ICO to satisfy Next.js decoding. Compact header regression coverage replaces the removed hover mega-menu expectation with the keyboard-accessible category drawer.

The commerce smoke passed at all five widths with zero runtime/network errors. Catalog regression initially sampled a streamed route before navigation settled; its other checks passed. A focused mobile regression confirmed category-filtered catalog → drawer Explore → all eight products, empty query string, closed drawer and zero runtime/network errors. The committed test now waits for the complete route/content condition rather than sampling immediately.

Session-gated mega navbar: restored upper navigation styles exactly to the pre-refinement version. Guest rendering is checked for upper primary links/search, no lower mega rail, original desktop menu breakpoint and catalog navigation. The lower rail is gated by server-verified email confirmation; authenticated browser acceptance remains pending. Lint, type-check and production build passed.

### AI worker credential diagnostics (2027-01-02)

- Ubuntu worker virtual environment: 10 unit tests passed, including read-only checks, modern API key header and sanitized provider failures. Python dependency check passed. Web lint, type-check and build passed using unchanged cached targets. Hosted gateway logged HTTP 401; successful live credential verification and a new GPU reconstruction remain pending.
