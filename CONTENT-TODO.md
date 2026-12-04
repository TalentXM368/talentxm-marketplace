# Content to verify before launch

The site copy follows the **TalentXM Website Phase 1 Final Copy** document (Nov 16, 2026), word for word. Nothing below appears on the site as a placeholder.

## Facts the copy leaves to fill (`content/site.ts`)

- [ ] **Group email** (G-05, C-07, C-08). The site uses `hello@talentxm.ai`. Confirm it is a shared inbox, or replace it.
- [ ] **LinkedIn URL** (C-08). The site uses `https://www.linkedin.com/company/talentxm`. Confirm it.
- [ ] **Zoho Bookings link** (C-08). Set `bookingUrl`; the "Book a call" block on `/contact` stays hidden until then. Check the embedded page once the link exists: the block has not been tested with a real booking page.
- [ ] **Workato marketplace listing URL** (S-03). Set `workatoListingUrl`; "Workato recipes and connectors" on `/ai-agents` becomes a link.

## Agents (`content/agents.ts`)

- [ ] Product confirms each agent's stage against the AI Product Master Tracker (P-03, P-04).

## Differences from the copy document, for sign-off

- [ ] **Systems strip (S-06)** shows the ten system names as text labels. The copy tags them as logos; there are no approved logo files yet.
- [ ] **Partner strip (H-02)** shows the three proof points as text for the same reason.
- [ ] **Cookie banner (G-10)** is not built, because the site sets no analytics cookies. Add it with the first analytics tool.
- [ ] **Floating "Contact us" button** was removed. It offered WhatsApp and routes to retired pages; every page now has "Talk to us" in the header and at the end.
- [ ] **POC Library is in the header and footer.** The copy document lists five header links (G-01); this is a sixth.
- [ ] **Section nav.** Home, AI Agents, Industry Agents and Flexible Talent have a strip under the header that jumps to each section. Its labels are the section titles, shortened; they are not in the copy document.
- [ ] **Why TalentXM (H-09) and the FAQs** show one answer at a time. The words are unchanged, but three of the four H-09 paragraphs start closed.
- [ ] **Stage legend (P-04) removed.** Industry Agents shows each agent's stage label without the line explaining what the seven labels mean. The meanings are still in `content/agents.ts`.
- [ ] **Consent checkbox** on the contact form was replaced by the C-05 statement, as the copy specifies. Counsel may want to confirm that a statement is enough.

## Pages outside the copy document

- [ ] **POC Library** (`/poc-library`). Its copy predates the Final Copy document. Review the transcript-based POC copy, and check DenialXM and Eligibility Check Genie against their videos.
- [ ] **Legal pages** (`content/legal.ts`): counsel review of Privacy and Terms, including the DPDP Act and US state privacy wording. The Cookies and Accessibility pages are live but not linked from the footer. The legal text still names BlockTXM Inc.; the rest of the site no longer does.

## Redirects

- [ ] Retired pages (Services, Industries, agent detail pages, Work, Trust, Careers, Marketplace) redirect to the closest Phase 1 page (`next.config.ts`). Confirm the targets.
- [ ] Confirm that no active users rely on `/login`, `/admin` or the dashboards before they return 410 (`proxy.ts`).

## Held for Phase 2 (from the copy document)

S-04 "What agents do in practice", the Logistics and Retail blocks, healthcare agents not yet ready, cross-industry agents, the public talent marketplace and an Enterprise Solutions page of its own.
