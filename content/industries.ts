import type { Industry, IndustrySlug } from "./types";

// Industry sections of the Industry Agents page (P-03), in page order. Each slug is the section's anchor.
// Logistics and Retail are held for Phase 2: the tracker has no agents for them yet.

export const industries: Industry[] = [
  {
    slug: "healthcare",
    name: "Healthcare",
    intro: "Agents for patient access and revenue cycle work, running inside your EHR and payer connections.",
    comingNext: ["prior authorization", "claims", "patient intake", "care gap closure", "referral management"],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    intro: "Agents for equipment reliability and technical knowledge, built on the data your teams already collect.",
  },
  {
    slug: "finance-procurement",
    name: "Finance & Procurement",
    intro: "Agents that take routine questions, checks and follow-ups off finance, procurement and revenue teams.",
  },
  {
    slug: "staffing-talent",
    name: "Staffing & Talent",
    intro: "Agents that help recruiting and staffing teams find, match and place people faster.",
    comingNext: ["bench redeployment matching"],
  },
];

export const industryAgentsPath = "/industry-agents";

/** Link to an industry's section on the Industry Agents page. */
export function industryHref(slug: IndustrySlug) {
  return `${industryAgentsPath}#${slug}`;
}
