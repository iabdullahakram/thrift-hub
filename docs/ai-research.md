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

Proposed experiment: 15–20 products across shoes, bags, furniture, electronics and clothing; record generation latency, success rate, geometry/texture fidelity, visible-defect preservation, file size, mobile rendering and actual cost. Full quality benchmark not run; see smoke-test observations below. Visual search: evaluate image embeddings and pgvector retrieval. No paid AI calls without approval; deterministic bargaining avoids token dependence.

## Free-provider smoke test — 2026-12-30

![Anonymous test: incomplete](https://img.shields.io/badge/generation-not_yet_verified-F48DA9) ![Cost: zero](https://img.shields.io/badge/out_of_pocket-PKR_0-D5EF83)

**Method:** Anonymous HTTP/Gradio requests from the Ubuntu development device. Same public Stable Fast 3D chair example (`chair1.png`, 512 × 512 RGBA; SHA-256 `2503c12a74419d91a4c6c9f1affc48fee6e2b8b9091956ca6211e91ada57b5bf`). No real listing images or credentials. No Azure resources, paid calls or dependency changes.

| Provider | Observed access | Generation result |
| :--- | :--- | :--- |
| [Stable Fast 3D](https://huggingface.co/spaces/stabilityai/stable-fast-3d) | HTTP 200 config; preprocessing succeeded in same-session queue retry | No GLB; unspecified server error on both attempts |
| [TRELLIS.2](https://huggingface.co/spaces/microsoft/TRELLIS.2) | HTTP 200 upload and preprocessing; 512 resolution | No GLB; unspecified server error after submission |
| [Hunyuan3D 2.0](https://huggingface.co/spaces/tencent/Hunyuan3D-2) | HTTP 200 upload and job submission | No GLB; unspecified server error after ~62 s end to end |
| [TripoSR](https://huggingface.co/spaces/stabilityai/TripoSR) | HTTP 503 on config | Could not submit |

**Interpretation:** Successful HTTP submission is not evidence of reconstruction quality. The precise failure cause was not returned. Hugging Face [ZeroGPU usage limits](https://huggingface.co/docs/hub/spaces-zerogpu) list 2 GPU minutes for anonymous usage and 5 for signed-in free accounts; quotas and queue availability may change. Public demos are not reliable production endpoints. TRELLIS.2's demo requests a 240-second GPU allocation, making anonymous access particularly constrained. The next experiment is an authenticated free-account run; interactive [Colab](https://research.google.com/colaboratory/faq.html) is an additional research-only GPU route, not a persistent backend. Verify commercial terms before public deployment, especially for [Hunyuan's regional license](https://github.com/Tencent-Hunyuan/Hunyuan3D-2/blob/main/LICENSE).

### Cost contingency (not approved for purchase)

| Candidate | Published generation price | Approx. PKR at 278.22/USD |
| :--- | :--- | :--- |
| [fal TRELLIS](https://fal.ai/models/fal-ai/trellis) | $0.02 | 6 |
| [fal TRELLIS.2](https://fal.ai/models/fal-ai/trellis-2) (1024p) | $0.30 | 83 |
| [Tripo H3.1](https://developers.tripo3d.ai/en/pricing) (textured) | $0.30 | 83 |

Prices checked 2026-12-30; estimates exclude taxes, FX charges, retries and minimum prepaid credit purchases. Student target PKR 0; fallback maximum PKR 8,000 only after explicit approval. No paid provider selected. [Exchange rate reference](https://www.sbp.org.pk/assets/document/open-market-closing-exchange-rates-29-December-2026.pdf).

### Next evidence required

- [ ] Authenticate using a free account; run SF3D and TRELLIS.2 with the same sample.
- [ ] Export and structurally validate a real GLB; measure queue + end-to-end latency, bytes, textures and triangles.
- [ ] Compare representative owned product photos against reference views; score shape, appearance and visible defect fidelity.
- [ ] Select a provider only after measuring quality, latency, repeatability and actual cost.

## Authenticated free-tier retest — 2026-12-30

![SF3D: successful](https://img.shields.io/badge/SF3D-GLB_verified-D5EF83) ![Cost: zero](https://img.shields.io/badge/out_of_pocket-PKR_0-83DDE0)

A signed-in free Hugging Face browser session was used with the same public chair example for Stable Fast 3D. Defaults: foreground ratio 0.85, no remeshing, 1024 texture size. The generated GLB was downloaded separately and its glTF 2 binary header, length and JSON chunk verified.

| Result | Observation |
| :--- | :--- |
| Stable Fast 3D | Successful GLB export; 873,560 bytes, 1 mesh, 1 material, 2 textures, 20,008 triangles counted from accessors |
| SHA-256 | `320c114fc9f1825f52072910f3704779291719148913f6f78cdcda0f2ec997b6` |
| TRELLIS.2 | Browser upload chooser did not complete; official built-in example used instead, 512 resolution. Generation rejected: requested GPU duration 360 s exceeds current free allowance. No GLB. |
| Spend | PKR 0; no subscription, paid API, Azure credit or new credentials used |

**Interpretation:** This verifies feasibility of a free SF3D workflow, not accuracy or production reliability. The TRELLIS.2 live duration differs from the earlier source snapshot; the live rejection supersedes the earlier assumption. A controlled same-input quality benchmark, API authentication, repeatability and mobile rendering tests remain outstanding. Do not rotate accounts or tokens to circumvent quota. Generate and cache approved assets, and keep 2D available even during quota failures.

**Working recommendation:** use SF3D as the initial free candidate. Keep PRO or pay-per-generation as optional fallback only after approval. [Hugging Face PRO](https://huggingface.co/pro) lists $9/month and 40 daily ZeroGPU minutes; [free access](https://huggingface.co/docs/hub/spaces-zerogpu) currently lists 5 daily minutes. No production provider selected.
