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
cp .env.example .env   # fill in DATABASE_URL and Stripe keys
npx prisma migrate dev --name init
npm run dev
```

To receive Stripe webhooks locally:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

## How it works

1. **Create a pot** (`/pot/new`) — no login required. The response includes
   a `manageToken`, shown once, which acts as the organizer's credential for
   managing the pot and withdrawing funds later.
2. **Contribute** (`/pot/[slug]/contribute`) — guest checkout via Stripe
   Payment Intents. A webhook marks the contribution `PAID` and starts a
   72h hold before the funds are withdrawable.
3. **Manage & withdraw** (`/pot/[slug]/manage?token=...`) — the organizer
   completes Stripe Connect Express onboarding (identity verification) once,
   then can withdraw the available balance, choosing a tip percentage
   (0/2/4%) that funds the platform.

## Known MVP simplifications

These are deliberate shortcuts to get a working scaffold, not the intended
end state:

- **Organizer auth is a bearer token** (`manageToken`) rather than a real
  account/email-magic-link system. It's adequate for a prototype but should
  be replaced before handling real money at scale.
- **Contributions land in the platform's own Stripe balance** and are
  transferred to the organizer's Connect account at withdrawal time
  ("separate charges and transfers"), rather than sitting in a fully
  segregated per-organizer account from the moment they're paid.
- **Connect account country is hardcoded to `FR`** in the onboarding route.
- No email delivery is implemented (the manage link must be copied at
  creation time).

## Data model

See `prisma/schema.prisma`. Amounts are stored in minor currency units
(cents) throughout.
