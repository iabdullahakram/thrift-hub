# Database workspace

[Project hub](../README.md) · [Architecture](../docs/architecture.md)

Supabase PostgreSQL is approved. The reserved supabase/migrations directory follows the CLI layout (workdir: database). Migrations, seed data and database tests will be added after schema design. Keep migration files immutable after application. Never put live customer data, database passwords, or exports in Git.

## Phase 6 profile schema

Hosted migration 20270102015502_account_profiles applied to the authorized free project. The table uses RLS with owner-only policies, grants SELECT and limited INSERT/UPDATE columns to authenticated users, and denies anonymous/owner-ID changes. Run database/tests/account-rls.sql with an authorized SQL editor or disposable local database; all synthetic rows are rolled back. The file is an authorization smoke test, not a substitute for successful email authentication E2E.

## Phase 7 — Seller Studio

Phase 7: seller listing migration and rollback-only owner/public RLS smoke test. Private listing-media bucket, no production test records. See [Seller Studio](../docs/seller-studio.md).

## Phase 8 — AI 3D visualization

Phase 8: listing_3d_jobs migration and rollback RLS test, private listing-models bucket with worker-only writes and owner/public approval-based reads.
