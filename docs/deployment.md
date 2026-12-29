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

Workflow: approve requirement → update academic report and docs → issue/feature branch → local implementation → lint/typecheck/test/build → review → commit/push → deploy and smoke test → update evidence. Existing CI builds frontend; Azure workflow builds/pushes service images, not full deployment. Node alignment and real tests pending. OIDC, least privilege, secrets outside Git, Docker images, Terraform state protection, backups and restore drills planned. No resources provisioned by this documentation update.
