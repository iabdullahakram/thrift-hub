# Authentication & accounts — Phase 6

[Project hub](../README.md) · [Testing](testing.md) · [Architecture](architecture.md)

## Hosted development project

Supabase project: thrift-hub, Mumbai (ap-south-1), approved $0/month project quote. Project reference: hcggdzazijxqklhbwafh. The Ubuntu working copy is connected using the ignored apps/web/.env.local file. Do not commit credentials. Use the publishable key, never a service-role or secret key.

## Environment and URL setup

```bash
cp apps/web/.env.example apps/web/.env.local
```

Set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY from the project Connect dialog and SITE_URL to the canonical origin. For local use: http://localhost:3000. For deployment configure the actual HTTPS origin in Vercel environment variables, rebuild, and set the matching Supabase Auth Site URL. In Authentication → URL Configuration, explicitly allow http://localhost:3000/auth/confirm and http://localhost:3000/auth/confirm?flow=recovery for local testing, plus the exact deployed HTTPS equivalents. Do not use broad production wildcards. The URL settings were not changed through the connector; confirm them before testing email links.

Keep email confirmation enabled. Set the project password minimum to 12 characters to match the app validation, configure CAPTCHA/rate limits before public availability, and configure a transactional SMTP service for public registration. Supabase built-in SMTP only sends to pre-authorized organization members and is rate-limited. Do not disable confirmation just to bypass email restrictions.

- [Supabase redirect URLs](https://supabase.com/docs/guides/auth/redirect-urls)
- [Supabase custom SMTP and restrictions](https://supabase.com/docs/guides/auth/auth-smtp)
- [Supabase SSR](https://supabase.com/docs/guides/auth/server-side/creating-a-client)

## Test with your own authorized inbox

1. Run pnpm --filter web dev from the repo root; open http://localhost:3000/register.
2. Choose Buyer or Seller, enter a test display name, an authorized email and a unique password of at least 12 characters. Accept the prototype rules.
3. Open the confirmation link in the same browser (PKCE). Account page should show the verified email and preference. Save your profile, reload, sign out and sign back in to verify persistence.
4. Use /forgot-password and follow the recovery link in the same browser. Set a different unique password; verify login with the new password.
5. Never paste passwords or verification links into chat. No real orders, KYC, admin privileges or payments are enabled.

## Security model

- Validated server actions, verified getUser checks, supported SSR cookie refresh, no open redirect from callback query, and no shared caching of private session data. Only publishable key.
- profiles.id references auth.users; RLS with owner predicates, explicit column grants and constrained buyer/seller preference. Metadata is not an authorization claim. Future seller/admin privileges must be verified server-side.
- RLS smoke test passed against hosted project using synthetic rows rolled back in a transaction. Invalid sign-in and guest access verified; successful signup/confirmation, actual sign-out and password recovery are awaiting user inbox testing. Full security audit remains pending.

The hosted project is an academic development environment, not a production service. Monitor free-tier usage; no paid plan, SMTP service or cloud deployment was provisioned.

## Phase 7 — Seller Studio

Seller Studio uses a verified session and seller account preference. Buyer accounts redirect to Account; unauthenticated routes redirect to Login. See [seller studio](seller-studio.md).

## Phase 9 — Passwordless email OTP

The /login/otp route requests an OTP for an existing account (no automatic account creation), verifies the code through Supabase and initializes the normal profile/session. Password sign-in remains available. Account existence is not disclosed in the request response. Supabase enforces OTP validity, expiry and rate limits; CAPTCHA and production SMTP remain prerequisites for a public launch.

**Required dashboard setup:** Authentication → Email Templates → Magic Link. Save a template containing the code placeholder:

```html
<h2>Your Thrift Hub sign-in code</h2>
<p>Enter this one-time code on the login screen: <strong>{{ .Token }}</strong></p>
<p>If you did not request this code, ignore this email. Do not share it.</p>
```

Keep signup confirmation and password recovery templates unchanged. Use an authorized test inbox, request a code at /login/otp, enter it and verify the account session. Test an invalid/expired code and a non-existing address. Do not share codes or credentials. The connected database tool cannot edit hosted Auth email templates.

WhatsApp is not configured. Native Supabase WhatsApp OTP supports Twilio or Twilio Verify; an official sender, provider credentials, verified phone association and a delivery test are required. Do not rely on unofficial WhatsApp Web sessions as an authentication gateway. No paid provider was enabled.

- https://supabase.com/docs/guides/auth/auth-email-passwordless
- https://supabase.com/docs/guides/auth/phone-login
- https://supabase.com/docs/guides/auth/auth-smtp

## Phase 9 refinement
Hosted Magic Link or OTP template was verified with the code placeholder, and the branded subject was saved. Actual email receipt and successful verification still need an existing confirmed account and authorized inbox. The auth screens now use a focused single-row header, mobile form-first layout and translated titles. No SMS/WhatsApp provider was enabled.
