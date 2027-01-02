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

## Free alternative and viewer compatibility — 2026-12-30

![Two free exports](https://img.shields.io/badge/free_GLB_exports-2-D5EF83) ![Khronos validation](https://img.shields.io/badge/validation_errors-0-83DDE0)

| Provider | Input (public example) | GLB size | Triangles | Appearance | Khronos errors / warnings |
| :--- | :--- | ---: | ---: | :--- | :--- |
| Stable Fast 3D | Chair, 512 × 512 | 873,560 B | 20,008 | 2 embedded 1024 × 1024 JPEG textures | 0 / 1 |
| [InstantMesh](https://huggingface.co/spaces/TencentARC/InstantMesh) | Headphones (`earphone.jpg`), 370 × 500 | 1,651,488 B | 82,456 | Vertex colors; no texture or material | 0 / 0 |

InstantMesh settings: seed 42, 30 sampling steps, background removal enabled. [Code / Apache-2.0](https://github.com/TencentARC/InstantMesh); separately verify model/dependency and sample-data rights before redistribution. Input SHA-256 `18b416dc98ba18407fca34c1af4c932a2f4362f3ba327409ca6d78003b669155`; GLB SHA-256 `3122ee85f50f27cbd583ffaa91600bda6703ebdcaaafa30fafb14c0d0c6ad6e0`. Hunyuan3D's current public UI reports texture generation unavailable, so shape-only output was not generated. No paid usage.

**Validation:** [Khronos glTF Validator](https://github.com/KhronosGroup/glTF-Validator) `2.0.0-dev.3.10` checked both files offline. SF3D has a generated tangent-space warning; both have buffer-view target hints. No errors. A standalone research-only [model-viewer](https://modelviewer.dev/) `4.4.0` lab loaded and rendered both with camera controls in Brave on the Ubuntu laptop. Observed local load events: chair 1,197 ms, headphones 1,166 ms (one simultaneous desktop run, not network or mobile performance). Mouse rotation worked; at 390 px viewport both models remained visible in stacked panels. No physical mobile-device performance test. Images, models, validator JSON and the isolated lab are retained locally; binary examples are not committed.

**Qualitative observation:** SF3D reproduced a recognizable chair and tufted front, but brown/cream appearance and geometry details changed. InstantMesh retained blue headphone shape but obscured logos, trim and fine material detail. Different inputs are **not a controlled model-quality comparison**; unseen surfaces are synthesized. Neither model is proof of condition, accurate physical dimensions, authenticity or defects.

### Free-demo engineering guardrails

```mermaid
flowchart LR
 A["Original photos"] --> B["Queue one generation"] --> C["Validate / optimize"] --> D{"Seller accepts?"}
 D -->|Yes| E["Store approved GLB"] --> F["Lazy 3D preview"]
 D -->|No| G["2D only"]
 B -->|Quota / failure| G
 C -->|Invalid / oversize| G
 classDef photo fill:#83DDE0,color:#18181B,stroke:#83DDE0
 classDef ready fill:#D5EF83,color:#18181B,stroke:#D5EF83
 class A,G photo
 class E,F ready
```

- **Candidate:** SF3D first for the initial worker; InstantMesh as a separately evaluated fallback. Do not implement account rotation or assume a public Space has an SLA. Backend auth remains untested and requires a least-privilege Hugging Face token configured locally/server-side with user approval; never commit tokens.
- **Delivery targets (proposed):** valid GLB 2.0, prefer ≤ 3 MB; reject or optimize above 5 MB; prefer ≤ 50k triangles and review above 100k; single-click lazy loading; test actual mid-range phones and slow networks. These are project budgets, not measured limits. Try glTF Transform compression/decimation only after checking visual quality and viewer compatibility.
- **Storage estimate:** Supabase Free currently includes 1 GB file storage, max 50 MB/object and separate 5 GB uncached / 5 GB cached egress. 20 listings × (one ≤ 5 MB GLB + four ≤ 0.5 MB display photos) = ≤ 140 MB, excluding thumbnails, original capture sizes, backups and other app files. Monitor egress and keep originals/private drafts access-controlled; use cacheable approved files where appropriate. [Storage pricing](https://supabase.com/docs/guides/storage/pricing) · [File limits](https://supabase.com/docs/guides/storage/uploads/file-limits) · [Egress](https://supabase.com/docs/guides/platform/manage-your-usage/egress).
- **Research gate:** 15–20 owned/permissioned items, same input per provider and extra front/back reference photos; score geometry, color/material, detail and defect retention (1–5 rubric), note generation failure/latency, file bytes, triangles and actual costs. Keep failure denominator. No scores are invented. Real-user photo benchmark, repeated API requests, data privacy and mobile performance remain open.

## Phase 8 — AI 3D visualization

Phase 8 implements the consented pilot queue and SF3D adapter; manual InstantMesh import is supported. New authenticated generation and controlled benchmark remain pending. See [3D visualization](3d-visualization.md).
