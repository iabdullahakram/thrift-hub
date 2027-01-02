# Technology and dependency plan

[Project hub](../README.md) · [Folder structure](folder-structure.md)

## Verified installed frontend

| Technology | Version | Purpose |
| --- | --- | --- |
| Next.js | 16.5.3 | App Router |
| React / React DOM | 19.3.1 | Component rendering |
| TypeScript | 5.9.3 | Type safety |
| Tailwind CSS | 4.3.3 | Styling |
| Tailwind PostCSS / Turbopack | 4.3.5 / 4.3.3 | Build integration |
| Phosphor React | 2.1.10 | Consistent icons |
| Framer Motion | 15.0.3 | Transitions and layout motion |
| PostCSS | 8.5.35 | CSS processing |
| ESLint | 10.17.0 | Static checks |
| pnpm | 12.30.1 | Workspaces and lockfile |
| Turbo | ^2.11.17 (manifest) | Task orchestration |

Node locally: 26.14.0; CI targets 22. Align on a supported LTS in a separate tested upgrade. Do not upgrade installed versions during structural refactors.

## Marketplace foundation compatibility (2027-01-02)

- Next.js/React and installed motion library peer ranges are compatible; TypeScript and ESLint meet the installed Next.js ESLint configuration ranges.
- Tailwind CSS and its active Turbopack loader both resolve to 4.3.3. The unused alternative PostCSS adapter resolves to 4.3.5 with its own matching Tailwind dependency; no integration switch or upgrade is needed for this phase.
- Space Grotesk, Manrope and Noto Nastaliq Urdu use the existing Next.js font loader. No new packages or lockfile changes.
- Baseline and final web lint, TypeScript and production build passed (exit 0) on the existing branch. Final production output contains the existing static routes and self-hosted font assets.
- Headless Chrome smoke test of the production homepage: 320, 390, 768, 1024 and 1440 px had no page-level horizontal overflow after compacting the narrow navbar; Urdu selection set `lang="ur"`, `dir="rtl"` and the Urdu font with no overflow at 320 px. No new test dependencies.

- Shared UI phase uses native HTML controls/dialog, React deferred rendering and existing Framer Motion; no new packages. Baseline functionality, responsive smoke checks and interaction tests are recorded in [design system](design-system.md).

- Phase 4 uses Next Image with local concept JPEGs, existing Framer Motion layout transitions and browser-native storage/dialog/scroll APIs. Repeatable local Chrome CDP smoke script requires no additional JS dependencies. No package or lockfile changes.

## Proposed libraries — install at the relevant milestone

| Area | Preferred candidate | Why |
| --- | --- | --- |
| Accessible UI primitives | [Radix](https://www.radix-ui.com/primitives), selective shadcn/ui | Dialog, tabs, menus; not a second design system |
| Motion | Existing Framer Motion + CSS; [Motion guidance](https://motion.dev/docs/react-motion-config) | Purposeful hover/press/layout transitions and reduced motion |
| Forms and validation | React Hook Form + Zod | Form state and schema validation |
| API data | Native fetch first; TanStack Query when needed | Caching and server state, not duplicate global state |
| 3D viewer | [Google model-viewer](https://modelviewer.dev/) | GLB, orbit camera, poster and lazy load |
| GLB optimization | [glTF Transform](https://gltf-transform.dev/) | Compress mesh/textures after benchmark |
| API | [Fastify](https://fastify.dev/docs/latest/), TypeScript | Modular routes, JSON Schema, OpenAPI |
| Database/auth/storage | [Supabase JS](https://supabase.com/docs) + PostgreSQL/pgvector | Auth, RLS, media and vector search |
| Python worker | Python, Pydantic, HTTPX, Pytest; provider SDK only as needed | Async jobs/validation, provider adapter |
| AI generation | TripoSR/TRELLIS candidates | Choose only after model benchmark |
| Visual search | CLIP-compatible encoder + pgvector | Evaluate on own catalog |
| Tests | Vitest, Testing Library, [Playwright](https://playwright.dev/docs/intro), pytest | Unit, integration, E2E |
| Observability | Structured logs, OpenTelemetry, Sentry if free quota permits | Diagnose failures and usage |

## Animation decisions

- CSS for opacity/transform hover, focus and press; Motion for shared layout, drawers, modals and presence.
- Prefer 120–180 ms controls, 200–300 ms overlays; respect `prefers-reduced-motion`. Measure before adding another animation package.
- Evaluate LazyMotion with the installed library/API before adopting; no GSAP or other duplicate motion library unless a measured need arises.
- Lazy-load heavy 3D assets, never block checkout with decorative effects.

## Upgrade checklist

1. Check official release notes, peer dependencies and licenses; verify free quotas.
2. Upgrade a single compatible dependency group on a branch; commit regenerated lockfile.
3. Run TypeScript, lint, production build and feature tests before merging.
4. Update this table with resolved versions and actual results.

No new dependencies installed in the restructuring phase. Proposed libraries are not yet selected/version-pinned or implemented.

## Phase 5 frontend implementation

Existing Next.js App Router static route generation (eight sample product IDs), React client context for visit-only state, URLSearchParams for shareable filters, Framer Motion for selected/navigation transitions and Next Image for local media. No new dependencies or lockfile modifications. Backend catalog queries, authentication, persistent cart/wishlist, actual model rendering and checkout remain separate integrations.

## Phase 6 authentication and UI

Pinned @supabase/ssr 0.12.7 and @supabase/supabase-js 2.121.0; lockfile updated. Existing Next.js 16.5.3, React 19.3.1, Tailwind 4.3.3 and Framer Motion unchanged. Existing ESLint 10 vs compatibility ranges in eslint-plugin-import/jsx-a11y/react is still reported by pnpm peers check; lint, type-check and build run successfully. Supabase Postgres 17 free project (ap-south-1); authenticated RLS profile table. No service-role or secret key is required. No additional animation or i18n package.

## Phase 7 — Seller Studio

Phase 7 uses existing Next.js, Supabase PostgreSQL, Storage and SSR client, and Framer Motion; no new dependencies.

## Phase 8 — AI 3D visualization

Added exact @google/model-viewer 4.4.0 and compatible three 0.183.0, lazy in browser. Optional Python provider dependencies gradio-client 2.7.2 and Pillow 13.0.0.
