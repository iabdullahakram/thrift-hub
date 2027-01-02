# Phase 8 — AI image-to-3D visualization

## Flow

```mermaid
flowchart LR
 A[Seller photo + consent] --> B[Private Supabase queue]
 B --> C[Operator runs Python worker]
 C --> D[Stable Fast 3D free Space]
 D --> E[Validate bounded GLB]
 E --> F[Private Storage + seller review]
 F --> G{Approve and publish?}
 G -->|Yes| H[Lazy interactive 3D]
 G -->|No| I[Original 2D photos]
 D -->|Failure| I
```

- Seller selects an existing original photo and explicitly consents to sending a metadata-stripped copy to the free third-party research service. No sensitive images.
- One active job per seller, one request per photo; queued/running/ready/failed are actual database states, no fabricated percentage. An operator runs the worker for each free GPU request.
- Worker-only status and model metadata; seller can approve or hide ready models. Source must remain current; unpublished or archived listings and unapproved outputs stay private.
- Only an approved current model on a published listing is visible to buyers. Original photos appear first. Model Viewer 4.4.0 with Three 0.183.0 is loaded on interaction, supports orbit, zoom, reset, optional auto rotation, skeleton/download progress and error fallback. Reduced motion disables automatic motion.
- Private `listing-models` bucket accepts GLB only (5 MB limit); signed URLs expire after 15 minutes. Previously issued signatures may work until expiration. The AI approximation does not prove condition, authenticity or dimensions.
- Worker validates binary header, buffers/accessors, triangle budget (100k), static models, no external URI and supported extensions. This is bounded structural validation, not complete conformance/security scanning.

## Providers and cost

Stable Fast 3D is the initial automated adapter, using the inspected public Space `/run_button` contract. Current free Hugging Face capacity is limited, queues may fail and there is no production SLA. InstantMesh is a validated manual import fallback only. Both earlier genuine research models (873,560 B / 20,008 triangles and 1,651,488 B / 82,456 triangles) passed the new inspector. No paid resources used; current authenticated generation is blocked until the operator supplies a free HF token and backend secret securely. See [worker instructions](../services/ai-worker/README.md).

## Validation

- Hosted migration `20270102055439_listing_3d_jobs.sql`; synthetic rollback RLS test `database/tests/listing-3d-rls.sql` passed owner isolation, status grants, source photo checks, approval/publication and stale source visibility.
- Worker unit tests and real historical GLB validation; API signature inspected without GPU usage.
- Live worker credential setup, new GPU generation, actual private upload/download and seller acceptance still require a confirmed seller and local credentials. No real product/customer data transmitted in Phase 8.
- Production WebGL smoke passed with the real historical SF3D chair: no early GLB transfer, load, camera orbit, 2D return, five viewport widths (320/390/768/1024/1440), no runtime exceptions.
- Supabase security advisor: no lints; performance advisor flags overlapping read policies and a not-yet-used queue index (expected with an empty operational queue; revisit at scale).
- Local-only viewer smoke script: `bash apps/web/tests/viewer-smoke.sh /path/to/permissioned-research.glb` creates and removes a temporary fixture route and asset. Do not publish the fixture.
- No commercial accuracy benchmark or physical-device performance claim. Original photos and 2D publication remain available regardless of job state.

### Local credential preflight

Run `python services/ai-worker/scripts/run_local.py --check` inside the installed worker virtual environment before starting a job. Enter fresh credentials at the hidden prompts. The check confirms read-only queue access and Hugging Face identity separately, with no GPU call. A 401 requires checking the active secret in the matching hosted project; do not weaken RLS or store the secret in Git. Successful credentials do not guarantee free GPU access.
