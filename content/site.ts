import type { NavLink } from "./types";

// Site-wide copy from the Phase 1 Final Copy document (G-01 to G-07).

export const site = {
  name: "TalentXM",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://talentxm.ai",
  /** G-03 footer descriptor. */
  description:
    "TalentXM is an AI-native enterprise services company that builds and runs AI agents and automation, with flexible talent and delivery teams to scale them.",
  location: "Columbus, Ohio",
  regions: "Teams across the US, LATAM and India",
  // VERIFY: the copy asks for a group inbox, not a personal address (G-05, C-08). See CONTENT-TODO.md.
  email: "hello@talentxm.ai",
  phone: { display: "617-203-6860", href: "tel:+16172036860" },
  // VERIFY: LinkedIn URL (C-08).
  linkedin: "https://www.linkedin.com/company/talentxm",
  /** Zoho Bookings page for "Book a call" (C-08). The block stays hidden while this is empty. */
  bookingUrl: "",
  /** Workato marketplace listing (S-03). "Workato recipes and connectors" links to it once set. */
  workatoListingUrl: "",
  copyrightYear: 2026,
  /** G-02: the same wording and target everywhere. */
  primaryCta: { label: "Talk to us", href: "/contact" },
};

/** G-01. */
export const mainNav: NavLink[] = [
  { label: "AI Agents", href: "/ai-agents" },
  { label: "Industry Agents", href: "/industry-agents" },
  { label: "Flexible Talent", href: "/flexible-talent" },
  { label: "POC Library", href: "/poc-library" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Enterprise Solutions has no page of its own in Phase 1; it is a section of the home page. */
export const enterpriseSolutionsHref = "/#enterprise-solutions";

/** G-04. */
export const footerColumns: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Solutions",
    links: [
      { label: "AI Agents", href: "/ai-agents" },
      { label: "Industry Agents", href: "/industry-agents" },
      { label: "Flexible Talent", href: "/flexible-talent" },
      { label: "Enterprise Solutions", href: enterpriseSolutionsHref },
      { label: "POC Library", href: "/poc-library" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { label: "Privacy Policy", href: "/legal/privacy" },
  { label: "Terms of Use", href: "/legal/terms" },
];

/** H-02 and the proof-point order approved in the copy: Workato never leads the list or stands alone. */
export const partnerProof = [
  "Anthropic Claude Partner Network member",
  "Workato Silver Partner",
  "Workato Partner Agentic Hackathon, Excellence in Innovation",
];
