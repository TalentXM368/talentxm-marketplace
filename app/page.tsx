import { LogoForm } from "@/components/motion/logo-form";
import { Reveal } from "@/components/motion/reveal";
import { ScrubStatement } from "@/components/motion/scroll-type";
import { PageNav } from "@/components/layout/page-nav";
import { CheckList, ChipList, DisclosureList, NumberedSteps } from "@/components/sections/blocks";
import { CTABand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { Section, SectionHeader, SplitSection } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { ButtonLink } from "@/components/ui/button";
import { industries, industryAgentsPath } from "@/content/industries";
import { partnerProof, site } from "@/content/site";
import { organizationLd, pageMetadata, websiteLd } from "@/lib/seo";

// Home page, sections H-01 to H-11 of the Phase 1 Final Copy, in document order.

export const metadata = pageMetadata({
  title: "TalentXM: AI-Native Enterprise Services & Flexible Talent",
  description:
    "TalentXM builds and runs AI agents, delivers enterprise solutions and provides flexible talent, with teams across the US, LATAM and India.",
  path: "/",
  absoluteTitle: true,
});

/** H-03. */
const serviceLines = [
  {
    title: "AI Agents & Automation",
    body: "Agents and automated workflows that take on repetitive, multi-system work, connected to the platforms you already run.",
    link: { label: "Explore AI agents", href: "/ai-agents" },
  },
  {
    title: "Flexible Talent & Delivery",
    body: "Fractional experts, capability pods and dedicated teams that plug into your projects without a full hiring cycle.",
    link: { label: "See delivery models", href: "/flexible-talent" },
  },
  {
    title: "Enterprise Solutions",
    body: "Data engineering, CRM, HCM and ERP, system integration and web development, delivered by our own teams.",
    link: { label: "See enterprise solutions", href: "#enterprise-solutions" },
  },
];

/** H-08. */
const howWeWork = [
  { title: "Agree where to start", body: "Discovery, a pilot or a team placement, depending on what you need." },
  { title: "Flexible team deployment", body: "The right experts or pod start on your priority use case." },
  {
    title: "Billing agreed with you",
    body: "Rates and billing are set per engagement, based on the work you use, not idle headcount.",
  },
  { title: "Measured outcomes", body: "We set business outcomes together and track them continuously." },
];

/** H-09. */
const whyTalentXM = [
  {
    title: "AI-native from day one",
    body: "We didn’t add AI to an old services model. Agents and automation are how we deliver every engagement. They are built into how we scope work, run delivery and measure results. That means less manual effort in what we hand over, faster paths from idea to working solution, and teams who use AI in their own daily work. You get partners who know where AI pays off and where it doesn’t.",
  },
  {
    title: "Build and run",
    body: "Most projects stall in the gap between launch and daily use. We close that gap by staying with you after go-live. The same partner that designs and builds your agents can also staff and run them, through fractional experts, capability pods, dedicated teams or fully managed capability. There is no hand-off to a new vendor and no knowledge lost in transition. You have one point of accountability for performance over time.",
  },
  {
    title: "Enterprise integration",
    body: "An AI agent is only as useful as the systems it can reach. We connect agents and automated workflows to the platforms you already run, from ERP and CRM to HR and finance tools, through Workato, native APIs and other integration tools. Your data moves securely between systems, and agents act inside your processes rather than beside them.",
  },
  {
    title: "Global delivery",
    body: "Teams across the US, LATAM and India for coverage and cost flexibility.",
  },
];

/** Section nav. Labels are the section titles, shortened. */
const pageNav = [
  { id: "what-we-do", label: "What we do" },
  { id: "ai-agents", label: "AI agents" },
  { id: "industry-agents", label: "Industry agents" },
  { id: "flexible-talent", label: "Flexible talent" },
  { id: "enterprise-solutions", label: "Enterprise solutions" },
  { id: "how-we-work", label: "How we work" },
  { id: "why-talentxm", label: "Why TalentXM" },
];

const lede = "txm-lede text-txm-slate";

export default function HomePage() {
  return (
    <>
      <JsonLd data={organizationLd} />
      <JsonLd data={websiteLd} />

      {/* The hero and the partner strip share one surface: the logo form starts below the header and ends past the hero. */}
      <div className="txm-bleed" data-hero-scope="">
        <div className="txm-bleed-visual">
          <LogoForm tone="hero" />
        </div>
        <Hero
          size="lg"
          display
          bleed
          title="The AI-native enterprise services company"
          lede="We build and run AI agents, deliver the enterprise systems they work across, and provide flexible talent to scale both across your business."
          primary={{ label: "Explore AI agents", href: "/ai-agents" }}
          secondary={{ label: "Find flexible talent", href: "/flexible-talent" }}
          tertiary={{ label: "Enterprise solutions", href: "#enterprise-solutions" }}
        />

        <section aria-label="Our partner ecosystem" className="pb-20 lg:pb-28">
          <div className="txm-container">
            <div className="border-t border-white/15 pt-8">
              <p className="txm-eyebrow text-txm-yellow">Our partner ecosystem</p>
              <ul className="mt-5 flex flex-col gap-x-12 gap-y-3 lg:flex-row">
                {partnerProof.map((item) => (
                  <li key={item} className="txm-body font-medium text-white">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </div>

      <PageNav items={pageNav} />

      <Section id="what-we-do" tone="dark" labelledBy="what-title">
        <SectionHeader
          id="what-title"
          inverse
          reveal
          title="What we do"
          description="Three ways we help enterprise teams: AI agents that take on the work, flexible talent to staff it, and enterprise solutions for the systems underneath."
        />
        <Reveal as="ul" stagger data-cols="3" className="txm-deck mt-14 grid gap-6 lg:grid-cols-3">
          {serviceLines.map((s) => (
            <li key={s.title} className="flex flex-col rounded-2xl border border-white/15 bg-txm-surface p-7">
              <h3 className="txm-card-title text-white" data-size="lg">
                {s.title}
              </h3>
              <p className="txm-card-body mt-3 mb-6 text-txm-on-dark">{s.body}</p>
              <ButtonLink href={s.link.href} tone="dark" variant="text" className="mt-auto self-start">
                {s.link.label}
              </ButtonLink>
            </li>
          ))}
        </Reveal>
      </Section>

      <section aria-labelledby="gap-title" className="txm-section-dark border-t border-white/10 py-24 lg:py-36">
        <div className="txm-container">
          <ScrubStatement id="gap-title" text="AI pilots are easy. Running AI in operations is not." />
          <p className="txm-lede mt-10 max-w-2xl text-txm-on-dark">
            Most enterprise teams have tried AI tools. Few have agents working inside core processes, connected to
            their systems, with someone accountable for results. TalentXM closes that gap, from first use case to
            daily operation.
          </p>
        </div>
      </section>

      <SplitSection id="ai-agents" tone="light" titleId="agents-title" title="Put AI agents to work across your systems">
        <p className={lede}>
          We build agents that do real work. Each one is scoped to a process, integrated with your stack and measured
          against an outcome you care about.
        </p>
        <div className="mt-8">
          <CheckList
            items={[
              "Process discovery and use-case scoping",
              "Agent and workflow build, connected to your systems",
              "Monitoring, tuning and support after go-live",
            ]}
          />
        </div>
        <ButtonLink href="/ai-agents" variant="text" className="mt-8">
          Explore AI agents
        </ButtonLink>
      </SplitSection>

      <SplitSection id="industry-agents" titleId="industry-title" title="Agents built for your industry">
        <p className={lede}>
          Start from agents designed around your sector&apos;s workflows, systems and rules, then tailor them to the
          way you operate.
        </p>
        <div className="mt-8">
          <ChipList label="Industries" items={industries.map((i) => i.name)} />
        </div>
        <ButtonLink href={industryAgentsPath} variant="text" className="mt-8">
          See industry agents
        </ButtonLink>
      </SplitSection>

      <SplitSection id="flexible-talent" tone="light" titleId="talent-title" title="Flexible talent, when you need it">
        <p className={lede}>
          Add AI, automation and integration skills without a hiring cycle. Choose fractional experts, a capability
          pod, a dedicated team or fully managed capability, billed on what you use.
        </p>
        <ButtonLink href="/flexible-talent" variant="text" className="mt-8">
          See delivery models
        </ButtonLink>
      </SplitSection>

      <SplitSection
        id="enterprise-solutions"
        tone="dark"
        titleId="enterprise-title"
        title="Enterprise solutions for the systems you run on"
      >
        <p className="txm-lede text-txm-on-dark">
          Our teams design, build and support the core systems your business runs on, and connect them so data and AI
          agents can work across them.
        </p>
        <div className="mt-8">
          <CheckList
            tone="dark"
            items={[
              "Data engineering and analytics",
              "CRM implementation and support",
              "HCM and ERP implementation",
              "System integration",
              "Web development",
            ]}
          />
        </div>
        <ButtonLink href="/contact" tone="dark" variant="text" className="mt-8">
          Talk to us about enterprise solutions
        </ButtonLink>
      </SplitSection>

      <Section id="how-we-work" labelledBy="how-title">
        <SectionHeader
          id="how-title"
          reveal
          title="How we work"
          description="A clear path from first conversation to measured results."
        />
        <div className="mt-14">
          <NumberedSteps steps={howWeWork} label="How we work" />
        </div>
      </Section>

      <SplitSection id="why-talentxm" tone="light" titleId="why-title" title="Why TalentXM">
        <DisclosureList name="why" items={whyTalentXM} />
      </SplitSection>

      <SplitSection titleId="recognition-title" title="Recognized for innovation">
        <p className={lede}>TalentXM won Excellence in Innovation at the Workato Partner Agentic Hackathon.</p>
      </SplitSection>

      <CTABand
        size="xl"
        title="Let's find where AI pays off for you"
        description="Tell us about a process, a project or a skills gap. We'll reply with a clear next step."
        primary={site.primaryCta}
      />
    </>
  );
}
