import { CTABand } from "@/components/sections/cta-band";
import { Hero } from "@/components/sections/hero";
import { SplitSection } from "@/components/sections/section";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { organizationLd, pageMetadata } from "@/lib/seo";

// About page, section C-09 of the Phase 1 Final Copy. No leadership section.

export const metadata = pageMetadata({
  title: "About TalentXM · AI-Native Enterprise Services",
  description:
    "TalentXM is an AI-native services company headquartered in Columbus, Ohio, with delivery teams across the US, LATAM and India.",
  path: "/about",
  absoluteTitle: true,
});

const lede = "txm-lede text-txm-slate";

export default function AboutPage() {
  return (
    <>
      <JsonLd data={organizationLd} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "AboutPage", name: "About TalentXM", url: `${site.url}/about` }} />
      <Hero
        title="An AI-native enterprise services company"
        lede="TalentXM helps enterprise and mid-market teams put AI to work inside their operations. We design, build and run AI agents, deliver enterprise solutions from data engineering to ERP, and provide flexible talent and delivery models so the right skills are in place to scale them."
        breadcrumbs={[{ label: "About", href: "/about" }]}
      />

      <SplitSection titleId="story-title" title="Our story">
        <p className={lede}>
          We began in staffing and grew into AI-enabled capability transformation. That shapes how we work: every
          engagement pairs technology with the people who run it, from fractional experts to dedicated delivery teams.
        </p>
      </SplitSection>

      <SplitSection tone="dark" titleId="mission-title" title="Our mission">
        <p className="txm-h3 text-white">Make AI work in everyday operations, with the people to run it.</p>
      </SplitSection>

      <SplitSection tone="light" titleId="where-title" title="Where we work">
        <p className={lede}>
          Headquartered in Columbus, Ohio, TalentXM delivers with teams across the United States, Latin America and
          India. We serve healthcare, manufacturing, logistics, finance and retail organizations.
        </p>
      </SplitSection>

      <SplitSection id="partners" titleId="partners-title" title="Partners and recognition">
        <p className={lede}>
          We work with the platforms our clients run on. TalentXM is a member of Anthropic&apos;s Claude Partner
          Network and a Workato Silver Partner, and won Workato&apos;s Partner Agentic Hackathon Excellence in
          Innovation award.
        </p>
      </SplitSection>

      <CTABand
        title="Let's work together"
        description="Tell us where you want AI to make a difference."
        primary={site.primaryCta}
      />
    </>
  );
}
