# Copilot Agent Prompt — Prepare Kenaura for GitHub and Vercel Deployment

Act as a senior Next.js engineer and release engineer. You are working inside the existing **Kenaura** repository. Your job is to inspect, validate, harden and ship this existing polished frontend prototype to GitHub so it is ready for Vercel deployment. Do not redesign it from scratch and do not remove implemented pages or interactions.

## 1. Understand the product and preserve the direction

Kenaura is a Kenya-first, AI-assisted travel planning and concierge concept for first-time visitors to Kenya. The brand line is **“Kenya, made personal.”** The visual direction is editorial boutique travel: forest green, warm ivory, restrained terracotta action colour, Instrument Serif + DM Sans, authentic Kenya photography, generous whitespace and a premium but warm tone.

Preserve the design language. Avoid generic SaaS dashboards, excessive cards, gradients, glassmorphism, bright accent colours, excessive rounded corners, fake reviews, invented company credentials or unsupported claims.

The current website contains:

- `/` — scrollable homepage with hero, destination features, sample itinerary, Amina/Tavus concierge, how it works, Kenaura approach and partner CTA.
- `/destinations` — destination discovery mock page.
- `/journeys` — illustrative itinerary catalogue.
- `/about` — Kenaura positioning and approach.
- `/partners` — partner information and enquiry form demo.
- `/contact` — contact page and enquiry form demo.
- `/plan` — multi-step trip planner with date range selection and generated trip brief.

Keep all routes, responsive layout, navigation and working demo interactions intact.

## 2. Inspect before modifying

1. Inspect `package.json`, `tsconfig.json`, `next.config.ts`, `src/app`, `src/components`, `docs` and `.gitignore`.
2. Check the actual Node and npm versions available.
3. Check whether a lockfile exists and use the repository's existing package manager if present. Do not switch package managers unnecessarily.
4. Inspect all source files for TODOs, type errors, invalid imports, unused code that causes lint failures, broken links, inconsistent naming and client/server component mistakes.
5. Do not assume the site is ready just because the development server starts.

## 3. Secret and Tavus handling — critical

The Tavus API key is a secret. **Never paste it into source code, a React component, a public environment variable, a commit, build output, a screenshot, a log, this prompt or GitHub.** The user previously shared a key in chat; tell the user to revoke/rotate that key in Tavus and use a newly generated key only if direct server-side API operations are later implemented.

The current Tavus embed uses `NEXT_PUBLIC_TAVUS_DEPLOYMENT_ID` only. This deployment ID is public configuration and belongs in the browser. The `@tavus/embed` package does not need the Tavus API key for the embedded conversation flow. Keep `TAVUS_API_KEY` server-only and blank unless a real server-side Tavus API route is deliberately implemented.

Do the following:

- Confirm `.gitignore` excludes `.env*` and allows only `.env.example` to be tracked.
- Confirm `.env.local` is not tracked and contains no credential before any Git operations.
- Confirm no public-prefixed Tavus API key variable is defined or used anywhere in application code.
- Confirm `TAVUS_API_KEY` is never referenced in client components or bundled browser code.
- Keep `.env.example` as placeholders only. Do not insert the previously disclosed key.
- The user must create a Tavus Embed deployment in PAL Maker, set its allowed origins for localhost and production, then put the deployment ID in `NEXT_PUBLIC_TAVUS_DEPLOYMENT_ID` in local/Vercel environment settings.
- If the deployment ID is missing, preserve the honest preview/sample conversation fallback. Never invent a deployment ID or claim a live Tavus call is active.

Do not implement a direct Tavus API route merely to consume the key. Only do that if a specific server-side feature is requested and the exact current Tavus endpoint/schema is verified from official docs.

## 4. Validate and improve the implementation

Run the appropriate checks and fix issues rather than reporting them only:

1. Install dependencies with the correct package manager.
2. Run TypeScript validation (`npx tsc --noEmit`).
3. Run lint if a valid lint script/config exists; if not, add a reasonable lint setup only if it can be done without destabilising the project.
4. Run a full production build (`npm run build`).
5. Fix all build-blocking errors.
6. Verify all route files compile.
7. Test all navigation links and CTA destinations.
8. Test the planner date fields: arrival cannot be in the past; departure must be after arrival; nights calculate correctly; mobile date controls remain usable.
9. Test all planner steps, interest selection, generated brief, and copy action. If clipboard access is unavailable, the app must fail gracefully without crashing.
10. Test partner and contact form validation and their demo success states. Ensure the UI does not falsely claim that a real email has been sent.
11. Test the Tavus component in both states: deployment ID present (embed renders in a correctly sized container) and absent (preview remains visible). Do not fake a connected status.
12. Check all page layouts at approximately 1440px desktop, 1024px tablet and 390px mobile. Fix horizontal overflow, clipped headings, nav overlap, tiny controls and awkward image crops.
13. Confirm the site respects `prefers-reduced-motion` and uses semantic headings, labels, focus states and accessible button names.
14. Use browser testing if an available browser tool is connected. Do not claim visual browser testing if you only ran a build.

## 5. Content, reliability and legal boundaries

- Keep all sample itineraries clearly marked illustrative and subject to availability.
- Never claim accommodation, activities, transfers, flowers, drinks, flights or special requests have been booked or confirmed.
- Never invent customer testimonials, supplier agreements, official registrations, office addresses, phone numbers, prices, ratings or live inventory.
- Keep the trip planner described as an enquiry/brief generator, not a checkout or booking system.
- Keep the partner and contact forms clearly described as demo forms unless a real secure submission backend is added.
- Ensure the site has a truthful page title and meta description. Add `robots.txt`, `sitemap.xml` or metadata routes only if appropriate for the deployed domain; do not publish the placeholder `kenaura.example` canonical metadata as a real canonical domain.
- Check image URLs and handle unavailable remote images gracefully. Do not make the build dependent on downloading images at build time.
- Do not add tracking scripts or collect personal data without consent, disclosure and a clear purpose.

## 6. GitHub preparation

First inspect Git status and remotes. Do not overwrite user work or force-push.

If no Git repository exists, initialise one. If there is already a repository, preserve the current branch and uncommitted work. Check `.gitignore` before staging.

Before the first commit, explicitly inspect:

```bash
git status --short
git check-ignore -v .env.local
git ls-files | grep -E '(^|/)\.env(\.|$)|\.pem$|\.key$|credentials|secret'
```

If `.env.local` or another secret is already tracked, stop and remove it from the index safely, rotate the credential and explain the cleanup. Do not just rely on `.gitignore` for files already tracked.

Create a clear commit, for example:

```bash
git add .
git status --short
git commit -m "Build Kenaura travel concierge website prototype"
```

Do not push to an unknown repository. If a GitHub remote already exists and is clearly the intended repository, verify the remote URL and current branch, then push the current branch. If no remote exists, report that the user must create/select the GitHub repository and provide the exact commands to add the remote and push. Do not invent the GitHub username or repository URL.

Never force-push. Never commit secrets or `.env.local`.

## 7. Vercel deployment handoff

Prepare the code for Vercel's standard Next.js deployment. Unless needed, do not add a custom server, Dockerfile or unnecessary deployment configuration.

Provide the user with this deployment checklist:

1. Import the GitHub repository into Vercel.
2. Keep the framework preset as Next.js and use the repository root as the project root.
3. Add `NEXT_PUBLIC_TAVUS_DEPLOYMENT_ID` to Vercel Environment Variables for Production and Preview as appropriate.
4. Do not add the Tavus API key unless an implemented server-side API route needs it. If needed, add it as `TAVUS_API_KEY` with no `NEXT_PUBLIC_` prefix.
5. Add the deployed production URL to the Tavus Embed deployment's allowed origins.
6. Deploy and test all seven routes on desktop and mobile.
7. Verify the Vercel build logs contain no errors and the production Tavus embed loads only on an allowed origin.

## 8. Final report

When done, report:

- The actual commands run and whether each passed.
- Routes checked.
- Any bugs fixed.
- Whether Tavus is in preview mode or live mode (based on actual deployment ID configuration; do not guess).
- Git branch, commit hash and remote/push status.
- Any action still required from the user, especially rotating the exposed Tavus API key, setting the deployment ID, creating/choosing the GitHub repository, and connecting Vercel.

Do not claim the website is deployed unless you actually deployed it and verified the production URL. The target is a clean, build-passing GitHub repository prepared for Vercel deployment.
