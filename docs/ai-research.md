# AI and 3D research plan

[Project hub](../README.md) · [Requirements](requirements.md) · [Design](design.md)

## Reconstruction pipeline

```mermaid
flowchart LR
 A["Photos"] --> B["Validate"] --> C["Generate"] --> D["Optimize GLB"] --> E{"Seller approval"}
 E -->|Yes| F["Publish 3D"]
 E -->|No| G["Keep 2D"]
 C -->|Failure| G
```

> **Status:** proposed design / requirements; not verified implementation.

## Details

Core workflow: original photos → validate/preprocess → asynchronous reconstruction → GLB optimization → seller review → publish → optional buyer 3D viewer. Preserve original photos as authoritative condition evidence; label generated surfaces as approximations. On failure or low capability, retain 2D. Generate once and reuse. Limit job count and retries.

Candidates: [TripoSR](https://github.com/VAST-AI-Research/TripoSR), [TRELLIS.2](https://github.com/microsoft/TRELLIS.2), [Stable Fast 3D](https://github.com/Stability-AI/stable-fast-3d), [Meshroom](https://github.com/alicevision/Meshroom). Check licenses, export support, GPU needs and quotas before choosing. [ZeroGPU](https://huggingface.co/docs/hub/spaces-zerogpu) and Azure student GPU eligibility require validation. Local Intel HD 620 is not a CUDA GPU. [model-viewer](https://modelviewer.dev/) and [glTF Transform](https://gltf-transform.dev/) are viewer/optimization candidates.

Proposed experiment: 15–20 products across shoes, bags, furniture, electronics and clothing; record generation latency, success rate, geometry/texture fidelity, visible-defect preservation, file size, mobile rendering and actual cost. No benchmark results yet. Visual search: evaluate image embeddings and pgvector retrieval. No paid AI calls without approval; deterministic bargaining avoids token dependence.
