# Asianline

Premium, multilingual-ready cosmetics commerce platform built with Next.js 16, TypeScript, Tailwind CSS and Supabase.

## Included

- Responsive storefront, catalog search/filtering, category and product pages
- Persistent guest cart and wishlist
- Secure Supabase email/password authentication foundation
- Customer account and protected role-aware admin area
- Database-backed COD checkout with server-side price, coupon and stock validation
- Atomic order creation, inventory deduction, idempotency protection and order history
- Product, variant, inventory, review, coupon, banner and customer schemas
- Row Level Security for every public-schema table
- 8 categories, 8 original brands and 30 seed products
- SEO metadata, sitemap, robots policy, legal pages, contact and newsletter endpoints
- Unit tests for core commerce calculations

## Local setup

1. Install dependencies: `npm install`
2. Copy `.env.example` to `.env.local` and set the Supabase values.
3. Create a Supabase project.
4. Apply `supabase/migrations/20260722130000_initial_asianline_commerce.sql`.
5. Apply `supabase/seed.sql` for demonstration catalog data.
6. Run `npm run dev` and open `http://localhost:3000`.

The public storefront has a polished local preview dataset. Orders and authenticated workflows intentionally require a configured Supabase project.

## Environment variables

- `NEXT_PUBLIC_SITE_URL`: canonical public URL
- `NEXT_PUBLIC_SUPABASE_URL`: Supabase project URL
- `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`: browser-safe publishable key
- `SUPABASE_SECRET_KEY`: server-only secret key; never prefix with `NEXT_PUBLIC_`
- `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`: reserved for card-payment activation
- `RESEND_API_KEY`, `CONTACT_EMAIL`: reserved for transactional email activation

## Admin access

Admin authorization reads the trusted `app_metadata.role` claim. Set it to `admin` or `super_admin` using a secure server-side process. Never store authorization roles in user-editable metadata.

## Validation

```bash
npm run lint
npm run typecheck
npm run test
npm run build
```

## Deployment

Deploy the repository to Vercel, add the environment variables, apply the database migration and seed, then configure the production Supabase Auth Site URL and redirect URLs. The app remains build-safe when runtime credentials are absent, while database mutations return a controlled unavailable response until configured.

## Security notes

- Prices are never accepted from the browser during checkout.
- `place_cod_order` locks inventory rows and recalculates totals inside PostgreSQL.
- The service secret is only used in the order Route Handler.
- Every exposed table has RLS enabled.
- Customer profile updates are restricted to non-privileged columns.
- Admin access is checked server-side from signed app metadata.
