# AI worker — Phase 8

[Project hub](../../README.md) · [AI research](../../docs/ai-research.md) · [3D implementation](../../docs/3d-visualization.md)

The Python worker is a local, operator-triggered, one-job-at-a-time process. It claims consented queued requests, re-encodes the original image without metadata, calls the free SF3D Space, validates the model and writes private Storage and metadata. No GPU service or billing account is provisioned.

## Setup (Ubuntu)

From the repository root:
```bash
python3 -m venv ~/.venvs/thrift-hub-ai
source ~/.venvs/thrift-hub-ai/bin/activate
python -m pip install -r services/ai-worker/requirements-sf3d.lock
python -m pip install --no-deps -e ./services/ai-worker
python services/ai-worker/scripts/run_local.py --check
python services/ai-worker/scripts/run_local.py
```

Use a backend secret from your existing project's API Keys dashboard, never the public key or a Next.js variable. Use a least-privilege HF read token from https://huggingface.co/settings/tokens on a free account without paid credits. The shell-independent launcher prompts with Python getpass; enter replacement secrets locally only. Never paste secrets into chat, shell commands, commits or screenshots. If a credential is exposed, revoke it and create a replacement before running the worker. The launcher passes secrets only to the child process and does not save them in files or history. Do not automate paid calls or rotate accounts to bypass limits.

The read-only `--check` verifies the hosted Supabase job table and Hugging Face account identity independently. It does not claim a job, call an inference provider or verify GPU availability. A Supabase HTTP 401 means the gateway rejected authentication: copy the complete active secret from the correct project API Keys page. A successful check with no queued jobs is normal; queue a consented seller listing first.

For a permitted actual GLB export from the exact consented job image, use:
```bash
python -m thrift_hub_ai_worker.worker --job JOB_UUID --import-glb /path/to/export.glb --provider sf3d
# or --provider instantmesh, for a real InstantMesh export
```
Operator must confirm provenance; this path does not generate a model. It accepts queued or failed jobs only. Never assign a research asset from a different source to a real listing.

Run the worker once per approved pilot generation. No background daemon, automatic retry or always-on GPU; if killed after claiming, the running row needs operator inspection and explicit recovery. The worker sets a 420 s provider deadline and model budget of 5 MB / 100k triangles. Full glTF conformance and production hardening (moderation, external-service SLA, global quota, cleanup/recovery automation) remain future work.
