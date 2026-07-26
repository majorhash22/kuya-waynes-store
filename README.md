# Kuya Wayne's Sari Sari Store

A complete, responsive Next.js website for Kuya Wayne's Sari Sari Store in Regina, Saskatchewan.

## Included

- Home, Shop, What's New, Services, Locations, About, Contact, and Checkout pages
- Responsive mobile navigation
- Searchable and filterable reference product catalog
- Persistent local cart with pickup and Regina delivery options
- Stripe Checkout endpoint that activates when keys are configured
- Owner-facing New Arrivals preview form
- Supabase schema for products, inventory, orders, and new arrivals
- LocalBusiness structured data and page metadata
- Embedded Google Maps
- Loading screen, scroll progress, reveal motion, hover interactions, and reduced-motion support
- Generated project-owned production imagery and design concepts

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

For a production check:

```bash
npm run typecheck
npm run build
npm start
```

## Deploy to Railway

This project includes a Railway configuration file and uses Next.js standalone output.

1. Create a GitHub repository and push this project to it.
2. In Railway, choose **New Project**, then **Deploy from GitHub repo**.
3. Select the repository.
4. Add the variables from `.env.example` under the Railway service's **Variables** tab.
5. Deploy the service.
6. Open **Settings**, then **Networking**, and generate a public domain.
7. Set `NEXT_PUBLIC_SITE_URL` to the generated domain and redeploy.

Railway reads `railway.json`, builds with `npm run build`, copies public and static assets into the standalone output, starts the standalone server with `npm run start`, checks `/` for deployment health, and restarts the service if it exits unexpectedly.

## Environment setup

Copy `.env.example` to `.env.local` and add the credentials for your project.

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.ca
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=
NEXT_PUBLIC_DELIVERY_FEE_CAD=7.50
```

The site runs without these values in setup mode. Stripe checkout returns a clear configuration message until `STRIPE_SECRET_KEY` is present.

## Supabase

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Add the Supabase values to `.env.local`.
4. Add staff authentication before exposing `/admin/new-arrivals` in production.
5. Replace the local preview storage in `components/OwnerArrivalForm.tsx` and `components/ArrivalsFeed.tsx` with authenticated Supabase reads and writes.

The schema enables row level security. Public users can read active products and published arrivals. Authenticated users can manage both.

## Stripe

The checkout endpoint is in `app/api/checkout/route.ts`. It creates CAD Stripe Checkout sessions for the cart and adds the configured delivery fee when delivery is selected.

Before accepting live orders:

1. Confirm every product, price, and stock count.
2. Confirm the Regina delivery fee and delivery area.
3. Add Canadian tax handling as advised by the business accountant.
4. Add Stripe webhooks to write paid orders to Supabase.
5. Add refund, substitution, cancellation, and pickup policies.
6. Test Stripe in test mode from cart through webhook fulfillment.

## Content that must be confirmed before launch

- Exact Regina and Weyburn hours
- Current status of the Weyburn location
- Current product inventory and CAD pricing
- Whether the $7.50 delivery fee is still accurate
- Whether delivery should be integrated or handled manually
- Whether the Our Lady of Guadalupe product line is active
- Whether `kuya-waynes.com` is owned or used by the business
- Whether the site should pull a live Facebook feed

These items are visibly flagged in the interface where relevant. The project does not invent answers.

## Contact form

The contact form includes a complete success state but does not transmit messages in setup mode. Connect it to one of:

- A Supabase Edge Function
- Resend
- Postmark
- The store's preferred form provider

## Design references

The generated concepts are retained in `public/concepts`. Production images are in `public/images`. All visible interface text, controls, navigation, forms, and product data remain code-native.
