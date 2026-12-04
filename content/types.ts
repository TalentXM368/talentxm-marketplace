// Content model for Phase 1, following the Phase 1 Final Copy document.

export type IconName =
  | "layers"
  | "database"
  | "sparkles"
  | "shield"
  | "server"
  | "users"
  | "heart-pulse"
  | "factory"
  | "receipt"
  | "calendar"
  | "pill"
  | "activity"
  | "flask"
  | "mail"
  | "workflow"
  | "compass"
  | "target"
  | "handshake"
  | "globe"
  | "file-check"
  | "badge-check"
  | "clipboard"
  | "graduation"
  | "lightbulb"
  | "clock"
  | "repeat"
  | "wrench"
  | "building"
  | "lock"
  | "eye"
  | "scale";

/** Requires at least N items, so content rules from A4 are checked by the compiler. */
export type AtLeastOne<T> = [T, ...T[]];
export type AtLeastTwo<T> = [T, T, ...T[]];
export type AtLeastThree<T> = [T, T, T, ...T[]];

export interface Seo {
  /** 60 characters or fewer, without the " | TalentXM" suffix. */
  title: string;
  /** 155 characters or fewer. */
  description: string;
}

export interface Faq {
  q: string;
  /** Plain text, also used for the FAQ schema. */
  a: string;
  /** Rendered in place of `a` when the answer carries a link. */
  rich?: React.ReactNode;
}

export type TechCategory = "platform" | "integration" | "ai" | "standard";

export type IndustrySlug = "healthcare" | "manufacturing" | "finance-procurement" | "staffing-talent";

export type FormId = "F-01";

/** Stage labels set by Product (Phase 1 Final Copy, P-04), in order of maturity. */
export type AgentStage =
  | "in-development"
  | "poc-in-progress"
  | "ready-for-demo"
  | "demo-completed"
  | "internal-deployment"
  | "production-deployment"
  | "commercially-available";

export interface VideoAsset {
  title: string;
  /** YouTube or Vimeo embed URL. */
  embedUrl: string;
  thumbnail: string;
  duration?: string;
}

/** One card on the Industry Agents page (P-03): name, stage, what it does, what it is built to change. */
export interface Agent {
  slug: string;
  name: string;
  stage: AgentStage;
  industry: IndustrySlug;
  does: string;
  outcome: string;
}

export interface Industry {
  slug: IndustrySlug;
  name: string;
  intro: string;
  /** Shown after the cards as "Coming next: …". */
  comingNext?: string[];
}

export interface DeliveryModel {
  slug: string;
  name: string;
  icon: IconName;
  description: string;
}

/** Industry folders in the POC Drive library. */
export type PocCategorySlug = "healthcare" | "financial-services" | "manufacturing" | "retail";

/** Folders under "Business Functions" in the POC Drive library. */
export type BusinessFunctionSlug =
  | "customer-service"
  | "finance"
  | "human-resources"
  | "marketing"
  | "procurement"
  | "recruiting"
  | "sales"
  | "supply-chain";

export interface PocCategory {
  slug: PocCategorySlug;
  name: string;
  icon: IconName;
}

export interface BusinessFunction {
  slug: BusinessFunctionSlug;
  name: string;
}

export interface Technology {
  slug: string;
  name: string;
  group: TechCategory;
}

export interface PresentationAsset {
  title: string;
  /** Google Slides /embed or Drive /preview URL. */
  embedUrl: string;
  /** Where "Open presentation" goes. */
  openUrl: string;
}

export interface VideoMoment {
  time: string;
  title: string;
  detail: string;
}

export interface Poc {
  slug: string;
  title: string;
  /** Industry filters on the POC library. Empty for cross-industry POCs, which are found by function. */
  categories: PocCategorySlug[];
  functions: BusinessFunctionSlug[];
  /** Links the POC to the sections of the Industry Agents page. */
  industries: IndustrySlug[];
  /** Agent slug, when the POC demonstrates a catalogue agent. */
  agent?: string;
  summary: string;
  problem: string;
  solution: string;
  outcomes: AtLeastOne<string>;
  /** What the POC deliberately does not do, as stated in the video or deck. */
  boundaries?: string[];
  /** Technology slugs from content/pocs.ts. */
  technologies: AtLeastOne<string>;
  video: VideoAsset;
  /** Key moments in the video, written from its transcript. `time` is m:ss. */
  walkthrough?: AtLeastOne<VideoMoment>;
  presentation?: PresentationAsset;
  /** ISO date the video was published. */
  publishedAt: string;
  seo: Seo;
}

export interface NavLink {
  label: string;
  href: string;
  description?: string;
}
