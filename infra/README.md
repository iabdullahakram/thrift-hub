# Infrastructure

[Project hub](../README.md) · [Deployment](../docs/deployment.md)

| Directory | Purpose |
|---|---|
| docker | Existing local PostgreSQL/Redis Compose; loopback only |
| terraform/environments | Reserved environment roots |
| terraform/modules | Reserved reusable Azure components |
| examples | Inactive legacy Kubernetes/CD examples |

Only the local Compose file is runnable today. No Azure resources created, no cloud deployment enabled. Supabase remains the approved database; legacy Azure PostgreSQL/ACR examples are **not** current provisioning templates. The former Azure image-push workflow is inactive until real API and worker containers are ready.
