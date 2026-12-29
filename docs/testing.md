# Testing and evidence

All tests below are planned, not executed. Previous academic PASS and latency claims are draft placeholders, not evidence.

| Test | Acceptance target |
|---|---|
| Auth/RBAC | Unauthorized access denied |
| Catalog | New/pre-loved and filters correct |
| 3D generation | Success/failure/retry and review workflow |
| Viewer | Rotate/zoom/reset, original photos and fallback |
| Concurrency | One unique item cannot be sold twice |
| Checkout | Sandbox callbacks idempotent; failure recoverable |
| Bargaining | Floor enforced server-side |
| Visual search | Relevant results on labeled dataset |
| Accessibility | Keyboard, contrast, reduced motion; WCAG 2.2 AA target |
| Performance | LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 under appropriate measurement |
| Recovery | Backup restore and redeploy demonstrated |

Record date, commit, environment, dataset, method, observed result and evidence for each run. No fabricated metrics.
