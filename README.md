# Money Pot

An online group money-pot platform: create a pot for an event (birthday,
farewell, wedding, cause), share it via link or QR code, and let people
contribute by card with no account needed. Organizers withdraw funds to
their bank account and choose what (if anything) to leave the platform as
a tip — there's no mandatory fee.

## Stack

- Next.js 16 (App Router, TypeScript, Tailwind)
- Prisma + PostgreSQL
- Stripe (Payment Intents for contributions, Connect Express for payouts)

## Getting started

```bash
npm install
cp .env.example .env   # fill in DATABASE_URL, Stripe keys, RESEND_API_KEY, SESSION_SECRET
npx prisma migrate dev --name init
npm run dev
```

To receive Stripe webhooks locally:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## Deployment (Vercel + Neon)

1. Create a Neon Postgres project. Set `DATABASE_URL` to its pooled
   connection string and `DIRECT_URL` to its direct (non-pooled) one —
   migrations need the direct connection to take advisory locks the pooler
   blocks.
2. `vercel link`, then `vercel env add` for `DATABASE_URL`, `DIRECT_URL`,
   `STRIPE_SECRET_KEY`/`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`/
   `STRIPE_WEBHOOK_SECRET` (live-mode, with a webhook endpoint registered at
   `https://<domain>/api/stripe/webhook`), `NEXT_PUBLIC_BASE_URL`,
   `RESEND_API_KEY`, `EMAIL_FROM`, `SESSION_SECRET`.
3. Deploy — the `build` script (`prisma migrate deploy && next build`) applies
   pending migrations before building.
4. Run through pot creation → contribution → withdrawal once with a real
   low-value live-mode charge before treating it as launched.

## How it works

1. **Create a pot** (`/pot/new`) — no login required. We email the
   organizer a one-time link to `/pot/[slug]/manage`, which they can
   exchange for a signed session cookie (see `lib/manage-login.ts` and
   `lib/manage-session.ts`).
2. **Contribute** (`/pot/[slug]/contribute`) — guest checkout via Stripe
   Payment Intents. A webhook marks the contribution `PAID` and starts a
   72h hold before the funds are withdrawable.
3. **Manage & withdraw** (`/pot/[slug]/manage`) — the organizer completes
   Stripe Connect Express onboarding (identity verification) once, then can
   withdraw the available balance, choosing a tip percentage (0/2/4%) that
   funds the platform. If they don't have a valid session, the page prompts
   for their email and re-sends the manage link.

## Known MVP simplifications

These are deliberate shortcuts to get a working scaffold, not the intended
end state:

- **Contributions land in the platform's own Stripe balance** and are
  transferred to the organizer's Connect account at withdrawal time
  ("separate charges and transfers"), rather than sitting in a fully
  segregated per-organizer account from the moment they're paid.
- **Connect account country is hardcoded to `FR`** in the onboarding route.

## Data model

See `prisma/schema.prisma`. Amounts are stored in minor currency units
(cents) throughout.
