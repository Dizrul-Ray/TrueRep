# TrueRep Local MVP

Next.js + Prisma MVP for a vendor-first local event discovery and application platform.

## Features
- Role-based auth (vendor, organizer, admin) with Auth.js and dev email fallback.
- Public events discovery with filters, sort, list/map toggle, and event details.
- Vendor profile vault surface + saved searches + digest infrastructure.
- Organizer dashboard for event/applications overview and event creation API.
- Admin dashboard for organizer verification, event moderation, reports, and subscription visibility.
- Stripe checkout/webhook stubs with graceful disabled state when keys are missing.

## Setup
1. `cp .env.example .env`
2. `docker-compose up -d`
3. `pnpm install`
4. `pnpm prisma:generate && pnpm prisma:migrate`
5. `pnpm prisma:seed`
6. `pnpm dev`

## Commands
- `pnpm dev`
- `pnpm build`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`

## Seeded users
- Admin: `admin@truerep.local`
- Organizers: `hello@riverfrontfest.com`, `events@midtownpopup.co`
- Vendors: `vendor1@truerep.local`, `vendor2@truerep.local`

Use `/login` and email dev fallback (credentials provider) in local development.
