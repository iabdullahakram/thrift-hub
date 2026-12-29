# Thrift Hub engineering rules

Read [requirements](docs/requirements.md), [folder guide](docs/folder-structure.md), [architecture](docs/architecture.md) and [design](docs/design.md) before changing code.

- Preserve feature/domain boundaries. One React component per kebab-case filename, PascalCase component export; use framework-required filenames and Python snake_case where necessary.
- Add features in the appropriate web feature or API module. Keep AI provider logic inside the worker. No speculative packages or empty implementation files.
- Do not claim that scaffolded features or unrun tests are complete. Use sandbox payments only.
- No secrets, real personal data, paid provisioning or account/credential changes without explicit approval.
- Verify existing dependency versions, lockfiles and docs; run lint, type-check and build before pushing.
- Follow the nested Next.js rules in `apps/web/AGENTS.md`. Design approval precedes production UI implementation.
- Update the project documentation and changelog for each meaningful change. Use small focused commits; never rewrite shared Git history without explicit authorization.
