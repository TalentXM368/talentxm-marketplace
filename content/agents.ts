import type { Agent, AgentStage, IndustrySlug } from "./types";

// Agent cards for the Industry Agents page (P-03). Only agents on the AI Product Master Tracker appear
// here, with the names and stages it gives them. VERIFY: Product confirms each stage before launch.

/** P-04 legend, in order of maturity. */
export const stages: { key: AgentStage; label: string; meaning: string }[] = [
  { key: "in-development", label: "In Development", meaning: "being built" },
  { key: "poc-in-progress", label: "POC in Progress", meaning: "proof of concept under way" },
  { key: "ready-for-demo", label: "Ready for Demo", meaning: "built and ready to show on your process" },
  { key: "demo-completed", label: "Demo Completed", meaning: "shown to client teams" },
  { key: "internal-deployment", label: "Internal Deployment", meaning: "in daily use at TalentXM" },
  { key: "production-deployment", label: "Production Deployment", meaning: "running live for a client" },
  { key: "commercially-available", label: "Commercially Available", meaning: "ready to buy and deploy" },
];

export function stageLabel(stage: AgentStage) {
  return stages.find((s) => s.key === stage)?.label ?? stage;
}

export const agents: Agent[] = [
  {
    slug: "schedulexm",
    name: "ScheduleXM",
    stage: "commercially-available",
    industry: "healthcare",
    does: "A patient scheduling agent that works through chat. It finds open slots in athenahealth and books, reschedules, cancels and confirms appointments, day or night, so patients don't wait on hold.",
    outcome:
      "Built to cut hold times and no-shows and give front-desk hours back. Listed on the athenahealth Marketplace.",
  },
  {
    slug: "eligibility-check-agent",
    name: "Eligibility Check Agent",
    stage: "poc-in-progress",
    industry: "healthcare",
    does: "An insurance eligibility agent. Staff check one patient in chat, run a full day's list from a spreadsheet or send a photo of the insurance card; the agent checks coverage with the payer in real time and flags anything that needs a person.",
    outcome: "Built to replace portal logins and re-keying, and to catch coverage issues before the visit.",
  },
  {
    slug: "denialxm",
    name: "DenialXM",
    stage: "ready-for-demo",
    industry: "healthcare",
    does: "A claim denial agent that works on both sides of submission. Before a claim goes out, it scores denial risk and flags the fix; after a denial, it drafts a payer-specific appeal with the supporting clinical evidence and tracks the result.",
    outcome: "Built to lower first-pass denials and recover more revenue on appeal.",
  },
  {
    slug: "refillxm",
    name: "RefillXM",
    stage: "ready-for-demo",
    industry: "healthcare",
    does: "A prescription refill agent. It collects requests from phone, portal and fax, checks patient, medication and last fill in the EHR, applies your refill protocol and sends the provider a decision to approve, then updates the chart and tells the patient.",
    outcome: "Built to shorten refill turnaround and cut nurse time per request.",
  },
  {
    slug: "patient-re-engagement-agent",
    name: "Patient Re-Engagement Agent",
    stage: "demo-completed",
    industry: "healthcare",
    does: "A patient reactivation agent. It finds patients with real clinical history who haven't been seen in over 90 days and have nothing booked, ranks them and feeds the list into automated outreach.",
    outcome: "Built to bring lapsed patients back into care without building lists by hand.",
  },
  {
    slug: "machine-health-ai",
    name: "Machine Health AI",
    stage: "ready-for-demo",
    industry: "manufacturing",
    does: "An equipment monitoring agent. It learns each machine's normal telemetry pattern, scores deviations as they happen and lets maintenance teams ask a diagnostics assistant what changed.",
    outcome: "Built to catch wear earlier and reduce unplanned downtime.",
  },
  {
    slug: "chemistxm",
    name: "ChemistXM",
    stage: "ready-for-demo",
    industry: "manufacturing",
    does: "A chemical document agent. It reads scientific PDFs, finds the molecular structures inside them and turns each one into a searchable chemical record with its related details.",
    outcome: "Built to cut manual document review and speed up R&D research.",
  },
  {
    slug: "ap-vendor-email-agent",
    name: "AP Vendor Email Agent",
    stage: "ready-for-demo",
    industry: "finance-procurement",
    does: "A supplier inbox agent for accounts payable. It reads and sorts vendor emails, looks up invoice, PO and payment status in SAP and connected finance tools, then replies, drafts a reply for review or escalates to AP with an approval card in Microsoft Teams.",
    outcome: "Built to answer suppliers faster, with a full audit trail and no added headcount.",
  },
  {
    slug: "rev-ops-sentinel",
    name: "Rev-Ops Sentinel",
    stage: "ready-for-demo",
    industry: "finance-procurement",
    does: "A renewal risk agent for subscription businesses. Before each renewal it gathers usage, support, payment and engagement signals, scores the risk with rules that show their reasons and opens a save plan with a named owner. It never changes prices, invoices or payments.",
    outcome: "Built to flag at-risk renewals while there is still time to act.",
  },
  {
    slug: "ai-sourcing-agent",
    name: "AI Sourcing Agent",
    stage: "internal-deployment",
    industry: "staffing-talent",
    does: "A candidate sourcing agent. It reads the job description, searches candidate data sources, scores skills and experience, flags profiles that look outdated or inconsistent and hands recruiters a ranked shortlist.",
    outcome: "Built to shorten time to shortlist.",
  },
  {
    slug: "talent-marketplace-ai",
    name: "Talent Marketplace AI",
    stage: "internal-deployment",
    industry: "staffing-talent",
    does: "A talent matching agent. It maps skills and experience across internal and external talent, reads each role or project requirement and recommends the best-fit people to hire or deploy.",
    outcome: "Built to fill roles faster and keep people deployed.",
  },
];

export function getAgent(slug: string) {
  return agents.find((a) => a.slug === slug);
}

export function agentsForIndustry(slug: IndustrySlug) {
  return agents.filter((a) => a.industry === slug);
}
