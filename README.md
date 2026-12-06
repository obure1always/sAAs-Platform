# Kenaura — Kenya, made personal.

A responsive, editorial-style website prototype for a proposed Kenya-first travel planning and concierge brand.

## What is included

- A scrollable home page with destination discovery, sample journeys, Amina, the Kenaura approach and partner CTA.
- Additional mock pages: Destinations, Journeys, Our Approach, For Partners and Contact.
- A multi-step trip planner with arrival/departure date selection, trip duration calculation, traveller count, destination, currency, budget, accommodation preference, interests, occasion and special requests.
- A generated trip brief that visitors can copy. It is an enquiry summary only, not a booking or quote.
- Tavus Amina video embed, plus an honest sample-conversation fallback when no deployment ID is configured.
- Responsive navigation and local-only partner/contact form success states.

## Run locally

Requires Node.js 20.9+.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000.

## Configure Tavus correctly

The current official `@tavus/embed` flow uses a **Tavus Embed deployment ID** in the browser. It does not require an API key in frontend code. The deployment ID is public configuration; the API key is a secret and must never be exposed through a `NEXT_PUBLIC_` variable, React component, client-side request or Git commit.

1. Configure Amina in Tavus PAL Maker. The suggested persona instructions are in `docs/AMINA_PERSONA.md`.
2. Create an **Embed** deployment.
3. Add `http://localhost:3000` and your future production domain to the deployment's allowed origins.
4. Set this in `.env.local`:

```env
NEXT_PUBLIC_TAVUS_DEPLOYMENT_ID=your_embed_deployment_id
```

5. Restart the local development server.

`TAVUS_API_KEY` is included in `.env.example` only as a server-only placeholder for future direct Tavus API operations. The current embedded video experience does not consume it. Keep it blank unless server-side Tavus API functionality is intentionally added.

**Security:** the API key previously pasted into the conversation should be revoked/rotated in Tavus before use. Do not copy that exposed value into this repository or a frontend environment variable. Add a newly generated key only to a secure local `.env.local` (which is gitignored) or to the hosting provider's server-side environment settings when a backend route actually needs it.

Official embed documentation: https://docs.tavus.io/sections/deployments/embed

## Deploy to Vercel

1. Push the project to a private or public GitHub repository (after checking that no `.env.local` or secrets are staged).
2. Import the repository into Vercel.
3. Set `NEXT_PUBLIC_TAVUS_DEPLOYMENT_ID` in Vercel Project Settings → Environment Variables.
4. Add the exact Vercel production domain to the Tavus deployment's allowed origins.
5. Deploy and verify the homepage, `/plan`, `/destinations`, `/journeys`, `/about`, `/partners` and `/contact` on desktop and mobile.

Only add `TAVUS_API_KEY` to Vercel's server-side environment settings if server-side API routes are implemented. Never use the `NEXT_PUBLIC_` prefix for it.

## Prototype boundaries

The website is a deployable frontend prototype, not a functioning online travel agency yet. The planner generates a client-side trip brief; enquiry forms show local demo confirmation and do not send messages. There is no database, account system, booking engine, supplier inventory/availability, flight search, payment processing, refund flow, CRM or email delivery. All sample itineraries are illustrative. A travel specialist must confirm supplier availability, special requests, final prices and bookings.

## Before public launch

- Replace the working brand name only after company-name and trademark checks.
- Replace demo contact/social links with verified business channels.
- Connect forms to a secure backend/CRM and add spam protection, privacy notice and consent.
- Replace image URLs with licensed/owned travel photography and add image attribution where required.
- Add real supplier information only after partner agreements and availability processes are in place.
- Configure analytics and monitoring with an appropriate privacy notice.
