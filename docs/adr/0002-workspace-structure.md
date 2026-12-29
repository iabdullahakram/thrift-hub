# ADR 0002 — Modular workspace structure

[Project hub](../../README.md) · [Folder guide](../folder-structure.md)

**Accepted:** 2026-12-30, based on approved architecture and the user's restructuring request.

| Before | After |
| --- | --- |
| 448-line StorySections.tsx | Feature components and separate cards/data/style files |
| Five empty service manifests | Modular API + independent Python AI worker |
| Active placeholder Azure image build | Inactive example until service deployment is ready |
| Azure PostgreSQL template alongside Supabase decision | Inactive legacy template; Supabase remains approved |

No infrastructure provisioned or new feature implemented. Keep historical commits; new changes do not add co-author trailers. Existing app routes and demonstration behavior preserved. Dependency upgrades follow separate compatible upgrade reviews.
