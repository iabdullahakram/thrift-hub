# Thrift Hub

Thrift Hub is a pnpm monorepo for a thrift marketplace, with a Next.js web app, backend services, shared types, and local infrastructure.

## Repository structure

```text
thrift-hub/
├── apps/
│   └── web/                  # Next.js storefront
├── services/
│   ├── api-gateway/
│   ├── identity-kyc-svc/
│   ├── catalog-ai-svc/
│   ├── order-escrow-svc/
│   └── realtime-tracking-svc/
├── packages/
│   └── shared-types/
├── infra/
│   ├── docker/               # Local PostgreSQL and Redis
│   ├── k8s/                  # Kubernetes reference manifests
│   └── terraform/            # Azure infrastructure
├── .github/workflows/        # CI and Azure image publishing
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Local startup

Install dependencies:

```bash
pnpm install
```

Start local PostgreSQL and Redis with Docker Compose:

```bash
docker compose -f infra/docker/docker-compose.yml up -d
```

Stop the local infrastructure:

```bash
docker compose -f infra/docker/docker-compose.yml down
```

Start the web app:

```bash
pnpm --filter web dev
```

## Azure infrastructure

Terraform provisions the Azure resource group, Azure Container Registry, Container Apps environment, and PostgreSQL Flexible Server. Set `TF_VAR_postgres_admin_password` to a secure password before planning; do not commit credentials.

```bash
cd infra/terraform
terraform init
terraform plan
```

The Azure image-publishing workflow also requires the GitHub repository variable `ACR_NAME`, secrets `AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, and `AZURE_SUBSCRIPTION_ID`, and an Azure federated identity with the `AcrPush` role on the registry.

## Live deployment

Vercel preview: [Add the live Vercel preview URL here](https://your-project.vercel.app)
