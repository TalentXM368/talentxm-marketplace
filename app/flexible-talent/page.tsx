import { PageNav } from "@/components/layout/page-nav";
import { Reveal } from "@/components/motion/reveal";
import { FAQ, NumberedSteps } from "@/components/sections/blocks";
import { InfoCard } from "@/components/sections/cards";
import { CTABand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { Section, SectionHeader, SplitSection } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { deliveryModels } from "@/content/delivery";
import { site } from "@/content/site";
import type { Faq } from "@/content/types";
import { pageMetadata, serviceLd } from "@/lib/seo";

// Flexible Talent page, sections T-01 to T-08 of the Phase 1 Final Copy.

const title = "Flexible Talent & Delivery Models · TalentXM";
const description =
  "Fractional experts, capability pods, dedicated teams and managed capability. Add AI and automation skills when you need them, billed on use.";

export const metadata = pageMetadata({ title, description, path: "/flexible-talent", absoluteTitle: true });

/** T-04. */
const engagement = [
  { title: "Discovery", body: "Agree scope, skills and the outcomes to measure." },
  { title: "Team deployment", body: "Matched experts or a pod start on priority work." },
  { title: "Consumption billing", body: "Pay at agreed rates for the work you use." },
  { title: "Measure and adjust", body: "Track outcomes and scale the team up or down." },
];

/** T-05. */
const reasons = [
  { title: "Start sooner", body: "Skip a full recruiting cycle for scarce AI and integration skills, among others." },
  { title: "Pay for use", body: "Consumption billing instead of fixed headcount." },
  { title: "Outcomes, not hours", body: "Success is measured on business results we set together." },
  { title: "Scale both ways", body: "Grow or shrink the team as priorities change." },
];

/** T-05b. */
const vetting = [
  {
    title: "Requirement match",
    body: "We turn your requirement into a skills profile and score each candidate against it.",
  },
  {
    title: "Profile verification",
    body: "We check work history and flag profiles that look outdated, inconsistent or AI-generated.",
  },
  {
    title: "Skills assessment",
    body: "A specialist in the field interviews and tests each candidate on the skills the role needs.",
  },
  { title: "Final review", body: "We share only candidates who pass every step, with notes on why each one fits." },
];

/** T-07. */
const faqs: Faq[] = [
  {
    q: "How fast can a team start?",
    a: "After we agree on the skills you need, we share vetted profiles within days.",
  },
  {
    q: "Which time zones do you cover?",
    a: "Teams in the US, LATAM and India let us match your working hours or extend coverage.",
  },
  {
    q: "Can we scale the team up or down?",
    a: "Yes. Team size follows your priorities, and billing follows consumption.",
  },
  {
    q: "What contracts do you use?",
    a: "A master services agreement (MSA), an NDA, a data processing agreement (DPA), a security and acceptable use agreement, and a non-solicitation and conversion fee agreement. Healthcare clients also sign a business associate agreement (BAA).",
  },
];

/** Section nav. Labels are the section titles, shortened. */
const pageNav = [
  { id: "models", label: "Delivery models" },
  { id: "engagement", label: "How it works" },
  { id: "why-flexible", label: "Why flexible" },
  { id: "vetting", label: "Vetting" },
  { id: "faq", label: "FAQ" },
];

export default function FlexibleTalentPage() {
  return (
    <>
      <JsonLd data={serviceLd("Flexible Talent & Delivery Models", description, "/flexible-talent")} />
      <Hero
        title="Flexible talent and delivery, on your terms"
        lede="Add AI, automation and integration skills as fractional experts, capability pods, dedicated teams or managed capability, billed on what you use."
        primary={site.primaryCta}
        breadcrumbs={[{ label: "Flexible Talent", href: "/flexible-talent" }]}
      />

      <PageNav items={pageNav} />

      <Section id="models" labelledBy="models-title">
        <SectionHeader
          id="models-title"
          reveal
          title="Four ways to work with us"
          description="Pick the model that matches your scope today, and change it as your needs change."
        />
        <Reveal stagger className="txm-cascade mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {deliveryModels.map((m) => (
            <InfoCard key={m.slug} icon={m.icon} title={m.name} body={m.description} size="md" />
          ))}
        </Reveal>
      </Section>

      <Section id="engagement" tone="dark" labelledBy="engagement-title" className="border-t border-white/10">
        <SectionHeader id="engagement-title" inverse reveal title="How an engagement works" />
        <div className="mt-14">
          <NumberedSteps steps={engagement} tone="dark" label="How an engagement works" />
        </div>
      </Section>

      <Section id="why-flexible" tone="light" labelledBy="reasons-title">
        <SectionHeader id="reasons-title" reveal title="Why flexible beats hiring or traditional outsourcing" />
        <Reveal stagger className="txm-cascade mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <InfoCard key={r.title} title={r.title} body={r.body} size="md" />
          ))}
        </Reveal>
      </Section>

      <Section id="vetting" labelledBy="vetting-title">
        <SectionHeader
          id="vetting-title"
          reveal
          title="How we vet talent"
          description="Every person we place goes through the same checks before you meet them."
        />
        <div className="mt-14">
          <NumberedSteps steps={vetting} label="How we vet talent" />
        </div>
      </Section>

      <SplitSection tone="dark" titleId="team-title" title="The team behind the work">
        <p className="txm-lede text-txm-on-dark">
          Our teams work across the US, LATAM and India and serve healthcare, manufacturing, logistics, finance and
          retail. TalentXM is a member of Anthropic&apos;s Claude Partner Network and a Workato Silver Partner.
        </p>
      </SplitSection>

      <SplitSection id="faq" tone="light" titleId="faq-title" title="Frequently asked questions">
        <FAQ items={faqs} />
      </SplitSection>

      <CTABand
        title="Tell us the skills you're missing"
        description="We'll suggest the model that fits: a fractional expert, a pod or a full team."
        primary={site.primaryCta}
      />
    </>
  );
}
