# AI worker

[Project hub](../../README.md) · [AI research](../../docs/ai-research.md) · [Folder structure](../../docs/folder-structure.md)

**Status: scaffold only.** Python worker separate from marketplace API. Provider choice follows the image-to-3D benchmark.

- jobs: asynchronous job handling, idempotency, retries and quotas.
- providers: replaceable Hugging Face/Azure/local adapters.
- pipelines: reconstruction, GLB optimization, embeddings.
- storage: object and metadata adapters.
- tests: fixtures, provider contracts and failure coverage.

Python package and module names use snake_case (Python import convention); repository folders use kebab-case. No GPU dependencies or network calls installed or configured.
