import { PageNav } from "@/components/layout/page-nav";
import { Reveal } from "@/components/motion/reveal";
import { CTABand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { Section, SectionHeader, SplitSection } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { StageChip } from "@/components/signature/signature";
import { ButtonLink } from "@/components/ui/button";
import { agents, agentsForIndustry } from "@/content/agents";
import { industries, industryAgentsPath } from "@/content/industries";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

// Industry Agents page, sections P-01 to P-06 of the Phase 1 Final Copy.
// Each industry is an H2 with its agent cards as H3s; every card has the same four rows.

const title = "AI Agents for Your Industry · TalentXM";
const description =
  "AI agents for healthcare, manufacturing, finance, procurement and staffing workflows. See what each agent does and its current stage.";

export const metadata = pageMetadata({ title, description, path: industryAgentsPath, absoluteTitle: true });

export default function IndustryAgentsPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "AI Agents for Your Industry",
          description,
          url: `${site.url}${industryAgentsPath}`,
          hasPart: agents.map((a) => ({ "@type": "Service", name: a.name, description: a.does })),
        }}
      />
      <Hero
        title="AI agents built for how your industry works"
        lede="Start from agents designed around your sector's workflows, systems and rules, then tailor them to your operation."
        primary={site.primaryCta}
        breadcrumbs={[{ label: "Industry Agents", href: industryAgentsPath }]}
      />

      <PageNav items={industries.map((i) => ({ id: i.slug, label: i.name }))} />

      <SplitSection tone="light" titleId="why-title" title="Why industry agents beat generic AI tools">
        <p className="txm-lede text-txm-slate">
          Generic AI tools stop at the edge of your industry&apos;s processes and rules. Industry agents start there,
          so you reach working results with less custom build.
        </p>
      </SplitSection>

      {industries.map((industry, i) => {
        const titleId = `${industry.slug}-title`;
        return (
          <Section key={industry.slug} id={industry.slug} tone={i % 2 === 0 ? "white" : "light"} labelledBy={titleId}>
            <SectionHeader id={titleId} reveal title={industry.name} description={industry.intro} />
            <Reveal as="ul" stagger data-cols="3" className="txm-deck mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {agentsForIndustry(industry.slug).map((agent) => (
                <li key={agent.slug} className="txm-card flex flex-col p-6 md:p-7">
                  <StageChip stage={agent.stage} className="self-start" />
                  <h3 className="txm-card-title mt-5 text-txm-ink">{agent.name}</h3>
                  <p className="txm-card-body mt-3 mb-6 text-txm-slate">{agent.does}</p>
                  <p className="txm-card-body mt-auto border-t border-txm-line pt-5 font-medium text-txm-ink">
                    {agent.outcome}
                  </p>
                </li>
              ))}
            </Reveal>
            {industry.comingNext && (
              <p className="txm-small mt-8 text-txm-slate">
                <span className="font-semibold text-txm-ink">Coming next:</span> {industry.comingNext.join(" · ")}
              </p>
            )}
            <ButtonLink href="/contact" className="mt-8">
              Request a demo
            </ButtonLink>
          </Section>
        );
      })}

      <SplitSection tone="dark" titleId="other-title" title="Don't see your industry?" className="border-t border-white/10">
        <p className="txm-lede text-txm-on-dark">
          Most agents adapt to any process-heavy operation. Tell us about yours.
        </p>
        <ButtonLink href={site.primaryCta.href} tone="dark" variant="text" className="mt-8">
          {site.primaryCta.label}
        </ButtonLink>
      </SplitSection>

      <CTABand
        title="See an agent working on your process"
        description="We'll walk you through the agent that fits your workflow and what a pilot looks like."
        primary={site.primaryCta}
      />
    </>
  );
}
