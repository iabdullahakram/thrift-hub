# Commerce — Phase 9
[Requirements](requirements.md) · [Authentication](authentication.md) · [Testing](testing.md)

## Buyer and seller journey
A published seller listing can be saved or added to an account shopping bag. Sign-in is required; sample cards remain visit-only. From the bag, change quantity or remove unavailable listings. Checkout is an educational simulation only: no payment provider, money, shipping address or real dispatch.

```mermaid
flowchart LR
 A[Published listing] --> B[Saved or shopping bag]
 B --> C[Atomic sandbox checkout]
 C --> D[Placed]
 D --> E[Seller processes]
 E --> F[Seller marks shipped]
 F --> G[Buyer confirms receipt]
```

## Boundaries
- Hosted migration 20270102061609: owner-scoped wishlist/cart, participant-scoped order history and private checkout/status functions exposed through authenticated invoker RPCs. No service-role key in the web app.
- Checkout revalidates availability, snapshots price/title, locks rows in stable order, archives sold-out listings and consumes cart entries atomically. Repeated request IDs return the original batch. Approved sellers can restore an archived listing to draft and enter new stock before publishing.
- Only a seller can accept or mark shipped; only the buyer can confirm receipt. Cancellation/refund, real shipping, payment gateway success/failure simulation, reviews and bargaining are future scope.
- Product IDs/title are user content, not translated automatically. New commerce UI includes Urdu labels and responsive/reduced-motion support.
- Checkout prices are the database price at submission; the bag displays an estimate. Confirmation of price changes and concurrency load/abuse tests remain follow-up.

## Acceptance
Use two authorized confirmed accounts and a seller listing with stock 1. Buyer adds, saves and places a sandbox order; verify stock is zero and listing disappears from public catalog. Seller accepts and marks shipped; buyer confirms receipt. Third account must not see orders. Repeat the submission UUID and confirm no duplicate. SQL rollback fixture: database/tests/commerce-rls.sql.

Security advisor: checkout_batches is intentionally deny-by-default (RLS enabled, no client policies or grants); the informational [RLS no-policy notice](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy) is expected.
