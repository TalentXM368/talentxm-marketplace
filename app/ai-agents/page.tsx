import { PageNav } from "@/components/layout/page-nav";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { CheckList, ChipList, FAQ, NumberedSteps } from "@/components/sections/blocks";
import { CTABand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { Section, SectionHeader, SplitSection } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";
import type { Faq } from "@/content/types";
import { pageMetadata, serviceLd } from "@/lib/seo";

// AI Agents page, sections S-01 to S-09 of the Phase 1 Final Copy. S-04 is held for Phase 2.

const title = "AI Agents & Enterprise Automation · TalentXM";
const description =
  "Put AI agents to work on your core processes. TalentXM scopes, builds, integrates and runs agents connected to the systems you already use.";

export const metadata = pageMetadata({ title, description, path: "/ai-agents", absoluteTitle: true });

const workatoRecipes = "Workato recipes and connectors";

/** S-03. */
const solutions: { title: string; body: string; bullets: string[]; link: string }[] = [
  {
    title: "Process & Exception Agents",
    body: "Agents that run a multi-step workflow across your systems, settle the routine cases on their own and send each exception to a person with the evidence attached.",
    bullets: [
      "Intake, sorting and routing of requests, emails and documents",
      "Checks against contract terms, policies and protocols",
      "Human approval before any sensitive action",
    ],
    link: "Talk to us about process agents",
  },
  {
    title: "Conversational Agents",
    body: "Agents your staff or customers talk to in chat. They answer questions and finish tasks, such as booking an appointment or checking a record, by acting in your systems.",
    bullets: [
      "Work inside Slack, Microsoft Teams or a web chat",
      "Look up, create and update records in connected systems",
      "Hand off to a person when a request falls outside their rules",
    ],
    link: "Talk to us about conversational agents",
  },
  {
    title: "Document Intelligence",
    body: "Agents that read PDFs, emails and images, pull out the fields that matter and write clean, structured data into your systems.",
    bullets: [
      "Extraction from invoices, contracts, insurance cards and technical documents",
      "Validation against the record already in your system",
      "Unclear items flagged for review, never guessed",
    ],
    link: "Talk to us about document agents",
  },
  {
    title: "Predictive & Risk Agents",
    body: "Agents that watch signals across your systems, score risk or unusual behavior against clear rules or learned baselines, and open a task for the person who needs to act.",
    bullets: [
      "Usage, payment, telemetry and engagement signals combined in one view",
      "Thresholds you set decide when a person is alerted",
      "Follow-up tasks with a named owner and due date",
    ],
    link: "Talk to us about predictive agents",
  },
  {
    title: "Integration & Automation",
    body: "Workflows that move data and actions between your systems without manual steps.",
    bullets: [
      workatoRecipes,
      "ERP, CRM, EHR and HR system integration",
      "Governed agent access to your systems through MCP",
      "Monitoring and error handling",
    ],
    link: "Talk to us about automation",
  },
  {
    title: "Agent Operations",
    body: "We run, monitor and improve your agents after launch.",
    bullets: ["Outcome and performance tracking", "Tuning and new use cases", "Access and governance reviews"],
    link: "Talk to us about agent operations",
  },
];

/** S-05. */
const steps = [
  { title: "Discover", body: "Map the process and pick the use case with the clearest payoff." },
  { title: "Design", body: "Define the agent's tasks, rules, data access and human checkpoints." },
  { title: "Build and integrate", body: "Build the agent and connect it to your systems." },
  { title: "Pilot", body: "Run it on real work with your team, measured against agreed outcomes." },
  { title: "Go live and run", body: "Roll out, monitor and keep improving." },
];

/** S-06, from the tracker. */
const systems = [
  "Workato",
  "athenahealth",
  "SAP S/4HANA",
  "SAP Ariba",
  "NetSuite",
  "Salesforce",
  "Zoho",
  "Slack",
  "Microsoft Teams",
  "Google Workspace",
];

/** S-07. */
const controls = [
  { term: "Least-privilege access", detail: "agents reach only the data and systems a use case needs" },
  { term: "Human checkpoints", detail: "you decide which actions need a person's approval" },
  { term: "Activity logs", detail: "agent actions are recorded and can be reviewed" },
  { term: "Your data, your rules", detail: "client data is handled under your access and retention policies" },
];

const inlineLink = "txm-focus font-semibold text-txm-accent underline underline-offset-2 hover:text-txm-base";

/** S-08. */
const faqs: Faq[] = [
  {
    q: "How is pricing structured?",
    a: "It varies by client. Some engagements start with discovery, others with a pilot or a team placement, and rates are agreed with you. Talk to us and we'll walk you through the options for your case.",
    rich: (
      <>
        It varies by client. Some engagements start with discovery, others with a pilot or a team placement, and rates
        are agreed with you.{" "}
        <Link href="/contact" className={inlineLink}>
          Talk to us
        </Link>{" "}
        and we&apos;ll walk you through the options for your case.
      </>
    ),
  },
  {
    q: "How long until an agent is live?",
    a: "It depends on the process and systems involved. You get a scoped timeline before any build starts.",
  },
  {
    q: "What happens to our data?",
    a: "Agents access only what a use case needs, under your access rules. We agree data handling with your security team before build.",
  },
  {
    q: "Can agents be customized?",
    a: "Yes. Each agent is configured to your process, rules, systems and approval points.",
  },
  {
    q: "Do we need Workato?",
    a: "No. Workato is one of the platforms we build on; we also integrate through native APIs and your existing tools.",
  },
  {
    q: "Who supports agents after launch?",
    a: "We can run and improve them as managed capability, or hand over to your team with documentation and training.",
  },
];

/** "Workato recipes and connectors" links to the marketplace listing once its URL is set in content/site.ts. */
function bullet(text: string) {
  if (text !== workatoRecipes || !site.workatoListingUrl) return text;
  return (
    <a key={text} href={site.workatoListingUrl} target="_blank" rel="noopener noreferrer" className={inlineLink}>
      {text}
    </a>
  );
}

/** Section nav. Labels are the section titles, shortened. */
const pageNav = [
  { id: "solutions", label: "Solutions" },
  { id: "how-it-works", label: "How it works" },
  { id: "systems", label: "Systems" },
  { id: "security", label: "Security" },
  { id: "faq", label: "FAQ" },
];

export default function AiAgentsPage() {
  return (
    <>
      <JsonLd data={serviceLd("AI Agents & Enterprise Automation", description, "/ai-agents")} />
      <Hero
        title="AI agents that do real work in your enterprise"
        lede={
          <>
            <p className="txm-lede">
              Most companies have experimented with AI. Far fewer have agents doing dependable work inside their core
              processes. TalentXM closes that gap. We find the workflows where AI will pay off, then design and build
              agents that handle them end to end.
            </p>
            <p className="txm-body">
              We connect those agents to the systems you already run, such as your ERP, CRM, HR and finance platforms,
              and set clear rules and human checkpoints. After launch, we stay accountable. We monitor performance, tune
              the agents as your business changes, and measure every one against the business outcomes we agreed with
              you at the start.
            </p>
          </>
        }
        primary={site.primaryCta}
        breadcrumbs={[{ label: "AI Agents", href: "/ai-agents" }]}
      />

      <PageNav items={pageNav} />

      <SplitSection tone="light" titleId="meaning-title" title="What AI agents mean for your operations">
        <p className="txm-lede text-txm-slate">
          An AI agent is software that can read, decide and act inside a business process, within rules you set.
          Paired with enterprise automation, agents take over repetitive multi-system work so your teams focus on
          exceptions and decisions.
        </p>
      </SplitSection>

      <Section id="solutions" labelledBy="solutions-title">
        <SectionHeader id="solutions-title" reveal title="Our AI solutions" />
        <Reveal as="ul" stagger data-cols="3" className="txm-deck mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {solutions.map((s) => (
            <li key={s.title} className="txm-card flex flex-col p-6 md:p-7">
              <h3 className="txm-card-title text-txm-ink">{s.title}</h3>
              <p className="txm-card-body mt-3 text-txm-slate">{s.body}</p>
              <div className="mt-6 mb-8">
                <CheckList items={s.bullets.map(bullet)} />
              </div>
              <ButtonLink href="/contact" variant="text" className="mt-auto self-start text-left">
                {s.link}
              </ButtonLink>
            </li>
          ))}
        </Reveal>
      </Section>

      <Section id="how-it-works" tone="dark" labelledBy="steps-title" className="border-t border-white/10">
        <SectionHeader
          id="steps-title"
          inverse
          reveal
          title="How it works"
          description="Five steps from first conversation to an agent running in production."
        />
        <div className="mt-14">
          <NumberedSteps steps={steps} tone="dark" label="How it works" />
        </div>
      </Section>

      <SplitSection id="systems" tone="light" titleId="systems-title" title="Works with the systems you already run">
        <p className="txm-lede text-txm-slate">
          We connect agents through Workato and native APIs, so they act inside your existing platforms rather than
          beside them.
        </p>
        <div className="mt-8">
          <ChipList label="Systems we connect to" items={systems} />
        </div>
      </SplitSection>

      <SplitSection id="security" titleId="security-title" title="Security and governance built in">
        <p className="txm-lede text-txm-slate">Agents work under the same controls as the rest of your enterprise.</p>
        <div className="mt-8">
          <CheckList
            items={controls.map((c) => (
              <span key={c.term}>
                <strong className="font-semibold text-txm-ink">{c.term}:</strong> {c.detail}
              </span>
            ))}
          />
        </div>
      </SplitSection>

      <SplitSection id="faq" tone="light" titleId="faq-title" title="Frequently asked questions">
        <FAQ items={faqs} />
      </SplitSection>

      <CTABand
        title="Have a process in mind? Let's scope it."
        description="Bring one workflow. We'll tell you if an agent fits and what it takes."
        primary={site.primaryCta}
      />
    </>
  );
}
