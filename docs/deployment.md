# Deployment and DevOps

[Project hub](../README.md) · [Requirements](requirements.md) · [Design](design.md)

## Delivery workflow

```mermaid
flowchart LR
 A["Approved scope"] --> B["Feature branch"] --> C["Tests and build"] --> D["Review"] --> E["Deploy"] --> F["Verify"]
```

> **Status:** proposed design / requirements; not verified implementation.

## Details

Existing Vercel frontend deployment and Azure IaC scaffolding; no verified backend deployment. Student Azure credit reported as $100/year; balance, expiration and GPU quota not verified. Zero out-of-pocket target. Avoid always-on GPU or paid resources without approval. Check free-tier limits and budget alerts; alerts are not hard spending caps. Use authorized subscription migration only.

Workflow: approve requirement → update academic report and docs → issue/feature branch → local implementation → lint/typecheck/test/build → review → commit/push → deploy and smoke test → update evidence. CI now checks the frontend with lint, TypeScript and build. Former Azure image-push workflow is inactive in infra/examples/github-actions until real containers are ready. Node alignment and integration tests remain pending. OIDC, least privilege, secrets outside Git, Docker images, Terraform state protection, backups and restore drills planned. No resources provisioned. See [infra workspace](../infra/README.md) and [folder guide](folder-structure.md).

## Phase 7 — Seller Studio

Apply the seller migration before deploying the web code. Verify the public Supabase URL and publishable key are configured in the Vercel environment; no service-role key is required. Configure authorized SMTP for public email delivery.

## Phase 8 — AI 3D visualization

Phase 8 worker is local and operator-triggered; only existing free project and HF free account, no secret in frontend or Vercel. Apply migration before web deploy; see [worker setup](../services/ai-worker/README.md).
