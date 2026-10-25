# Himalaya Products

A small hill shop and eatery in **Shama, Bageshwar, Uttarakhand**.

This repository contains:

- **Himalaya Products** — a catalog and guest checkout for hill staples.
- **The Click Eatery** — the restaurant story, menu, and visit information.

The build is being delivered in phases. Phase 1 provides the foundation: design system, public shell, placeholder routes, Supabase schema, RLS, and sample data. Catalog, cart/checkout, admin, and restaurant ordering arrive in later phases.

## Stack

- Next.js 16.4.3 (App Router, React 19, Turbopack)
- Tailwind CSS v4
- Supabase (Postgres, Auth, Storage)
- Zod, Zustand, Lucide, Framer Motion
- Vitest

## Local setup

Requirements: Node.js 22 LTS (Next.js 16 requires 20.9+) and npm.

```bash
npm install
```

Create your local environment file:

```powershell
# Windows PowerShell
Copy-Item .env.example .env.local
```

```bash
# macOS / Linux
cp .env.example .env.local
```

Fill in the Supabase values (see below), then start the dev server:

```bash
npm run dev
```

Open http://localhost:3000.

The site renders without Supabase credentials in Phase 1. Contact, WhatsApp, map, and UPI actions stay hidden until configured; FSSAI shows a dash until a number is added.

## Supabase setup

1. Create a Supabase project. The Mumbai region is the closest choice for Uttarakhand.
2. In **SQL Editor**, run these files in order:
   - `supabase/migrations/0001_schema.sql`
   - `supabase/migrations/0002_rls.sql`
   - `supabase/migrations/0003_storage.sql`
   - `supabase/seed.sql`
3. In **Project Settings → API**, copy:
   - Project URL → `NEXT_PUBLIC_SUPABASE_URL`
   - `anon` public key → `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `service_role` secret key → `SUPABASE_SERVICE_ROLE_KEY`
4. Put those values in `.env.local`. Never expose the service role key to the browser and never prefix it with `NEXT_PUBLIC_`.
5. Create the first admin in **Authentication → Users → Add user**. Confirm the email, then allowlist the user in SQL:

```sql
insert into public.admins (user_id)
select id
from auth.users
where email = 'owner@example.com'
on conflict (user_id) do nothing;
```

Replace the email before running the query. The admin UI is built in a later phase; the allowlist and RLS are ready now.

The seed is idempotent by fixed ID: it does not update existing rows, so admin edits are preserved. Deleted seed rows are recreated if you run it again. Run it on a fresh database for a clean demo. It creates 4 shop categories, 7 products with 14 variants, 5 menu categories, and 8 menu items.

### Verify policies

Inspect the policy matrix:

```sql
select tablename, policyname, roles, cmd, qual, with_check
from pg_policies
where schemaname = 'public'
order by tablename, policyname;
```

Expected behavior:

- `anon` can read categories, active products and their variants, menu categories/items, and public `site_settings`.
- `anon` has no access to `orders`, `messages`, or `admins`.
- A logged-in non-admin has the same access as `anon`.
- A user in `public.admins` can manage all tables through `public.is_admin()`.
- The `media` storage bucket is public for reads and admin-only for writes.

## Environment variables

| Variable | Required | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | No | Defaults to `http://localhost:3000`; set the final https URL in production. |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes | Public Supabase project URL. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes | Public anon key; RLS still applies. |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes for server writes | **Secret.** Server-only order/message creation and trusted reads. |
| `WHATSAPP_NUMBER` | No | Indian mobile number; `+91`, `0`, or 10-digit formats work. |
| `BUSINESS_PHONE` | No | Displayed as a `tel:` link when set. |
| `UPI_ID` | No | Shown only when the manual payment flow is implemented. |
| `UPI_PAYEE_NAME` | No | Displayed with the UPI QR. |
| `FSSAI_NUMBER` | No | Displayed in the footer when set. |
| `BUSINESS_ADDRESS` | No | Defaults to `Shama, Bageshwar, Uttarakhand`. |
| `GOOGLE_MAPS_URL` | No | Must be an `https://` URL. |

## Scripts

```bash
npm run dev        # local development
npm run build      # production build
npm run start      # serve the production build
npm run lint       # ESLint
npm run typecheck  # TypeScript, no emit
npm test           # Vitest, one run
npm run test:watch # Vitest, watch mode
```

## Data model

- `admins` — allowlist of Supabase Auth users who can manage the site.
- `categories`, `products`, `product_variants` — shop catalog. Variants hold prices and stock status.
- `menu_categories`, `menu_items` — restaurant menu.
- `orders` — guest orders with a server-created item snapshot. No public read/insert policies.
- `messages` — contact enquiries. No public read/insert policies.
- `site_settings` — runtime configuration with an `is_public` flag. UPI and payee values stay private.

Phase 1's public shell reads contact details from env. `site_settings` is ready for the admin to override runtime values in a later phase; private UPI values should stay there.

Money is stored as whole rupees in `integer` columns. The checkout route will recompute every price and line total on the server; browser-supplied prices are never trusted. Order items store a snapshot so later catalog edits do not rewrite history.

## Security notes

- The service role client lives in `src/lib/supabase/admin.ts` and imports `server-only`. Do not import it from a Client Component.
- `orders` and `messages` deliberately have **no** anon or non-admin policies. They are written by trusted server route handlers after Zod validation, rate limiting, and server-side price calculation.
- Public catalog access is read-only and limited to active products.
- The `media` bucket is public for images, but inserts, updates, and deletes require `public.is_admin()`.
- Keep the service role key, UPI ID, and payee name out of client bundles and public settings.
- New tables added in later phases must enable RLS, revoke default grants, and add explicit policies; do not assume the `public` schema means public access.
- Do not add “organic”, “certified”, or health claims without documentation.

## Current placeholders

- The wordmark is typographic; no logo file has been supplied.
- Product and restaurant photos are not uploaded; the `media` bucket is ready.
- Contact numbers, UPI details, FSSAI number, map URL, and restaurant timings are blank.
- Sample product and menu descriptions, origins, and process wording are illustrative; verify them with the owner before publishing.
- Legal pages (`/privacy`, `/terms`, `/shipping-returns`) are structured shells and need review before launch.
- Cart, checkout, order tracking, admin, and restaurant ordering are later phases.

## Deployment

1. Push the repository to GitHub.
2. Import it in Vercel and set the environment variables from `.env.example`.
3. Set `NEXT_PUBLIC_SITE_URL` to the production https origin.
4. Add the production admin callback URL in Supabase Auth when the admin login is built.
5. Run the migrations and seed against the production Supabase project before the first deploy.

## Project structure

```text
src/app/                 routes, metadata, global styles
src/components/          layout, brand, UI, home artwork
src/lib/                 env, Supabase clients, cart store, utilities
supabase/migrations/     schema, RLS, storage
supabase/seed.sql        sample catalog and menu
tests/                   Vitest unit tests
```

This project uses Next.js 16. Before changing framework-level code, read the bundled guide in `node_modules/next/dist/docs/`; the project’s `AGENTS.md` points there.
