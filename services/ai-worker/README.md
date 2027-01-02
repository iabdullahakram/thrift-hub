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
export SUPABASE_URL='https://hcggdzazijxqklhbwafh.supabase.co'
read -rsp 'Supabase backend secret key: ' SUPABASE_WORKER_SECRET; echo
export SUPABASE_WORKER_SECRET
read -rsp 'Hugging Face free-account read token: ' HF_TOKEN; echo
export HF_TOKEN
python -m thrift_hub_ai_worker.worker
unset HF_TOKEN SUPABASE_WORKER_SECRET
```

Use a backend secret from your existing project's API Keys dashboard, never the public key or a Next.js variable. Use a least-privilege HF read token from https://huggingface.co/settings/tokens on a free account without paid credits. Enter secrets locally into the hidden prompts; never paste them in chat/commits. Do not automate paid calls or rotate accounts to bypass limits.

For a permitted actual GLB export from the exact consented job image, use:
```bash
python -m thrift_hub_ai_worker.worker --job JOB_UUID --import-glb /path/to/export.glb --provider sf3d
# or --provider instantmesh, for a real InstantMesh export
```
Operator must confirm provenance; this path does not generate a model. It accepts queued or failed jobs only. Never assign a research asset from a different source to a real listing.

Run the worker once per approved pilot generation. No background daemon, automatic retry or always-on GPU; if killed after claiming, the running row needs operator inspection and explicit recovery. The worker sets a 420 s provider deadline and model budget of 5 MB / 100k triangles. Full glTF conformance and production hardening (moderation, external-service SLA, global quota, cleanup/recovery automation) remain future work.
