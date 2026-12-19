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
│   ├── k8s/
│   └── terraform/
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Local startup

Install dependencies:

```bash
pnpm install
```

Start local infrastructure:

```bash
docker compose -f infra/docker/docker-compose.yml up -d
```

Start the web app:

```bash
pnpm --filter web dev
```

## Live deployment

Vercel URL: _Add the live deployment URL here._
