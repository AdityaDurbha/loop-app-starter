# Loop — Gen Z Side Hustle OS (MVP)

This is a minimal, working starter you can run locally today and extend to full feature parity.

## Features
- Accounts: email/password via NextAuth Credentials (for demo).
- Profiles: user handle pages `/profile/[handle]`.
- Products: create & list digital products.
- Marketplace: browse products.
- Payments: Stripe Checkout (test).
- AI helper: optional OpenAI route to auto-write product descriptions.
- Database: Prisma + SQLite.

## TODO / Roadmap
- Stripe Connect for team revenue splits.
- Services booking + scheduling.
- Ratings/reviews + social feed.
- Pro plan (Stripe billing portal).

## Getting Started
1. Install deps
   ```bash
   npm install
   ```
2. Copy env
   ```bash
   cp .env.example .env
   # Fill in NEXTAUTH_SECRET, STRIPE_* keys (test), OPENAI_API_KEY (optional)
   ```
3. Init DB
   ```bash
   npx prisma migrate dev --name init
   ```
4. Run dev
   ```bash
   npm run dev
   ```
5. Create a user
   - Visit `/auth/signup`, then sign in and create a product in `/dashboard`.

## Stripe Webhook (optional, for recording orders)
```bash
stripe listen --forward-to localhost:3000/api/stripe-webhook
```

## Notes
- This is intentionally lean so you can iterate fast.
- Use Prisma to add fields like inventory, files, etc.
- Replace Credentials auth with OAuth (Clerk/Auth0/GitHub) for prod.
