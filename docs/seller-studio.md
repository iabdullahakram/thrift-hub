# Seller Studio — Phase 7

## Workflow

| Route | Purpose |
| --- | --- |
| /seller | Seller listing dashboard (up to 100 recent records) |
| /seller/listings/new | Save a private draft |
| /seller/listings/[id] | Edit details, upload photos, preview, publish, unpublish or archive |
| /listing/[id] | Public published detail; private owner preview for other statuses |
| / and /explore | Separate real-seller inventory, newest first by default; catalog supports title and filters |

Sign in with a confirmed email and choose seller mode in Account. Enter an accurate title, category, condition, price in PKR, quantity, description and condition report. Pre-loved items have quantity one. Save the draft before adding original images (up to three JPEG, PNG or WebP, each at most 3 MB). Preview, then publish. Unpublish to return to draft. Archive hides the listing; restore as draft to edit. Hard deletion is not enabled.

## Trust boundary

- Migration: `database/supabase/migrations/20270102023241_seller_listings.sql`, applied to the existing free Supabase project.
- Server verifies the authenticated user and seller preference on mutations. RLS protects ownership and restricts public select to published status. Direct mutation of owner ID is not granted.
- Private bucket `listing-media`: seller/listing-scoped paths, MIME and size controls, only referenced published images visible to others. Signed image URLs expire after 15 minutes; previously issued URLs may remain usable until expiry after unpublishing.
- Server validates fields and image signatures, and checks image availability before publication. Removing photo references precedes storage cleanup; cleanup can require a retry. No automated moderation, quota enforcement per seller or malware scanning has been added.
- Sample inventory remains illustrative. Live listings are separate, no real checkout and no verified condition/seller claims. User-entered content remains in its original language.

## Verification

Run `pnpm lint`, `pnpm type-check`, `pnpm build`, then `bash apps/web/tests/seller-smoke.sh` with configured Supabase environment. The rollback-only hosted SQL test `database/tests/seller-listings-rls.sql` passed for owner creation/read/update/publication, cross-account denial, foreign photo paths, anonymous draft/archived denial, published reads and restricted ownership updates. No persistent synthetic data created.

Positive human acceptance still requires a confirmed seller inbox: upload a real image, preview privately, publish, confirm anonymous visibility, unpublish and archive, then verify a different account cannot edit it. The default Supabase mail restrictions remain; public email delivery requires SMTP configuration. Do not treat the pilot as a production commerce service.

## Phase 8 — AI 3D visualization

Phase 8: optional 3D request after original photo upload and explicit provider consent. Worker processes, seller previews and approves; 2D publishing is never blocked.
