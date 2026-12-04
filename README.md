# talentxm.ai, Phase 1

The TalentXM corporate website, built in Next.js. Pages and copy follow the **TalentXM Website Phase 1 Final Copy** document (Nov 2026): Home, AI Agents, Industry Agents, Flexible Talent, Contact and About, each ending on "Talk to us". Section IDs from that document (H-01, S-03, P-03 and so on) are noted in the page files. All content is static and lives in typed files under `content/` or in the page itself, and the site deploys to Vercel.

## Stack

- Next.js 16 (App Router, TypeScript), with Cache Components turned on. Every marketing route is prerendered, and `ensureStatic = "navigation"` in `app/layout.tsx` enforces that.
- Tailwind CSS v4. Brand tokens are in `app/globals.css`; the brand guide (logo, colour, type, usage rules) is `BRANDING.md`.
- react-hook-form and zod for the contact form. The schema is shared between the client and `/api/forms/[formId]`.
- lucide-react for icons, and Montserrat (headings) plus Inter (body) through `next/font`.

## Scripts

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build, then the content gate (postbuild)
npm run start        # serve the production build
npm run lint
npm run typecheck
```

`npm run build` finishes by running `scripts/check-content.mjs`, the publish gate. It reads every prerendered page and fails the build on any of these:

- banned strings ("Live", "SOC 2 certified" and others)
- placeholders (`[BRACKETED]`, which includes `[FILL]` markers from the copy document, TODO, lorem, "Coming soon")
- missing or duplicate titles, or descriptions over 155 characters
- missing canonical URLs

Agent cards come from `content/agents.ts`: every agent needs a name, a stage (one of the seven Product labels), what it does and what it is built to change.

## Structure

```
app/                 the six pages, poc-library, legal, sitemap.ts, robots.ts, api/forms/[formId]
components/layout/   header + mobile menu, section nav (PageNav), footer, breadcrumb
components/sections/ hero, section header, split section, cards, numbered steps, FAQ, CTA band
components/catalog/  the filter menu used by the POC Library
components/signature/ StageChip
components/forms/    LeadForm (the contact form)
components/media/    VideoEmbed (lite POC player, loads the iframe on play)
content/             site settings, agents, industries, delivery models, POCs, legal
lib/                 SEO helpers and JSON-LD, form schemas and config
proxy.ts             410 responses for retired Replit routes
next.config.ts       301 redirect map (retired pages and legacy routes) and security headers
```

To edit copy, change the page file in `app/` or the data file in `content/`, and keep the wording in step with the copy document.

## Facts still to fill

The copy document marks four facts `[FILL]`. They live in `content/site.ts`:

- `email` and `linkedin`: current values, to be confirmed.
- `bookingUrl`: the Zoho Bookings page. The "Book a call" block on `/contact` appears once it is set.
- `workatoListingUrl`: the Workato marketplace listing. "Workato recipes and connectors" on `/ai-agents` links to it once it is set.

## Retired pages

Services, Industries, the agent detail pages, Work, Trust, Careers and Marketplace are not part of the Phase 1 site map. Their URLs redirect (301) to the closest page; the list is in `next.config.ts`. The POC Library is at `/poc-library` and is linked from the header and footer.

## POC Library

`/poc-library` lists every POC, with filters for category, technology and search. Each POC has its own page at `/poc-library/<slug>`.

- **Add a POC:** add an entry to `pocs` in `content/pocs.ts`. `categories` (industries) and `functions` (business functions) mirror the folders in the POC Drive library; the filters only offer values at least one POC uses. A new technology goes in `technologies`. The page, sitemap entry and social preview image are generated from that entry.
- **Video only in Drive:** use `driveVideo(id, title, duration, thumbnail)` and save a frame from the video in `public/images/pocs/` as the thumbnail (Drive thumbnails are often a black first frame).
- **Video:** use `youtube(id, title, duration)`.
- **Presentation:** use `drivePdf(id, title)`, or set `presentation` to a Google Slides `/embed` URL. Only embed decks meant for clients. Share the file as "anyone with the link", or visitors will see a sign-in prompt.
- **No presentation:** write the copy from the video transcript, and add `walkthrough` (key moments with `m:ss` times) and `boundaries` (what the POC deliberately does not do). On YouTube videos each walkthrough time starts the player at that point. Captions can be pulled with `yt-dlp --skip-download --write-auto-subs <url>`.
- **Link to an agent:** set `agent` on the POC to an agent slug from `content/agents.ts`. The POC page then links to that agent's section on `/industry-agents`.
- **Embed the assets elsewhere:** use `<PocAssets slug="…" />` from `components/poc/poc-assets.tsx`.
- Pages read POC data only through `lib/pocs.ts`. If the data moves to Drive, Cloudflare or Sanity, only that file changes.

## Forms

`/api/forms/[formId]` validates the payload against the contact form's zod schema, then creates a Lead in TalentXM's Zoho CRM through `lib/forms/zoho.ts`: name, email, company and job title go to their own Lead fields, and the topic and message go into Description. If Zoho fails, the visitor sees the "wasn't sent" message with the email address. Still to add: Turnstile against spam.

### Connecting Zoho CRM

1. In [api-console.zoho.com](https://api-console.zoho.com), signed in with the TalentXM Zoho account, add a **Self Client**.
2. In its **Generate Code** tab, enter the scope `ZohoCRM.modules.leads.CREATE`, choose a time and generate a code.
3. Put `ZOHO_CLIENT_ID` and `ZOHO_CLIENT_SECRET` in `.env.local`, then, before the code expires, run `node scripts/zoho-refresh-token.mjs <code>`. It saves `ZOHO_REFRESH_TOKEN` to `.env.local` without printing it. The refresh token does not expire; only the code does.
4. Copy the three `ZOHO_*` values into Vercel (Production and Preview); see `.env.example` for the optional ones. Redeploy.

Without these variables, `next dev` accepts the form and logs a warning; a production build returns an error so no request is lost silently.

## Deployment

Pushes to `main` deploy to production on Vercel, and pull requests get preview URLs. Preview deployments send `X-Robots-Tag: noindex` and a disallow-all robots.txt. To point at a different domain, set `NEXT_PUBLIC_SITE_URL`; the default is `https://talentxm.ai`.

See `CONTENT-TODO.md` for the copy and claims that need sign-off before launch.
