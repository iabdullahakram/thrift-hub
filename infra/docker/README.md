# Local containers

[Infrastructure](../README.md)

Existing PostgreSQL 16 + pgvector and Redis 7 for local development. Bind only to 127.0.0.1. Default credentials are local development only. Run from repository root:

    docker compose -f infra/docker/compose.yml config --quiet
    docker compose -f infra/docker/compose.yml up -d

Application Dockerfiles will be authored after the services run locally. No containers started by the restructuring.
