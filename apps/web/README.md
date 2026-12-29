# Web workspace

[Project hub](../../README.md) · [Folder guide](../../docs/folder-structure.md) · [Design](../../docs/design.md) · [Tech stack](../../docs/tech-stack.md)

**Existing frontend prototype** — homepage, navigation, search suggestions and demo 2D/3D toggle. Real product/checkout/AI routes remain pending.

```text
src/
├── app/
├── components/layout/navigation/
├── features/home/components/
├── features/home/data/
├── features/home/styles/
└── features/home/types/
```

From the repository root:

```bash
pnpm install --frozen-lockfile
pnpm --filter web dev
pnpm --filter web lint
pnpm --filter web exec tsc --noEmit
pnpm --filter web build
```

Read [AGENTS.md](AGENTS.md) before changes. Future feature directories are reserved, not implemented. One meaningful component per file; reusable UI goes in `components/ui`.
