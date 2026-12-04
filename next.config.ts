import type { NextConfig } from "next";

const isProduction = process.env.VERCEL_ENV ? process.env.VERCEL_ENV === "production" : true;

// Single-hop 301s. 410 routes (login, dashboards, retired AI tools) are handled in proxy.ts.
// Enterprise Solutions has no page of its own in Phase 1; it is a section of the home page.
const enterprise = "/#enterprise-solutions";
const industryAgents = "/industry-agents";

const redirectList: [string, string][] = [
  // Pages retired when the site moved to the Phase 1 Final Copy site map.
  ["/services", enterprise],
  ["/services/ai-automation", "/ai-agents"],
  ["/services/:domain", enterprise],
  ["/industries", industryAgents],
  ["/industries/healthcare", `${industryAgents}#healthcare`],
  ["/industries/manufacturing", `${industryAgents}#manufacturing`],
  ["/industries/:slug", industryAgents],
  ["/ai-agents/eligibility-verification", `${industryAgents}#healthcare`],
  ["/ai-agents/schedulexm", `${industryAgents}#healthcare`],
  ["/ai-agents/refillxm", `${industryAgents}#healthcare`],
  ["/ai-agents/predictive-maintenance", `${industryAgents}#manufacturing`],
  ["/ai-agents/machine-health-monitoring", `${industryAgents}#manufacturing`],
  ["/ai-agents/chemical-document-interpretation", `${industryAgents}#manufacturing`],
  ["/ai-agents/ap-vendor-email-assistant", `${industryAgents}#finance-procurement`],
  ["/ai-agents/:slug", industryAgents],
  ["/work", "/about"],
  ["/trust", "/about"],
  ["/careers", "/flexible-talent"],
  ["/marketplace", "/flexible-talent"],
  // Legacy Replit routes.
  ["/our-story", "/about"],
  ["/partners", "/about#partners"],
  ["/products", "/ai-agents"],
  ["/products-legacy", "/ai-agents"],
  ["/products/eligibility-verification", `${industryAgents}#healthcare`],
  ["/products/manufacturing-ot", `${industryAgents}#manufacturing`],
  ["/products/:slug/subscribe", "/ai-agents"],
  ["/products/:slug", "/ai-agents"],
  ["/for-companies/research-agent", "/ai-agents"],
  ["/for-companies/:path+", "/flexible-talent"],
  ["/for-companies", "/flexible-talent"],
  ["/for-clients", "/flexible-talent"],
  ["/for-talent/:path*", "/flexible-talent"],
  ["/job-board", "/flexible-talent"],
  ["/browse-jobs", "/flexible-talent"],
  ["/job/:id", "/flexible-talent"],
  ["/post-job", "/flexible-talent"],
  ["/find-talent", "/flexible-talent"],
  ["/talent/:id", "/flexible-talent"],
  ["/talent-discovery", "/flexible-talent"],
  ["/talent-orchestration", "/flexible-talent"],
  ["/talent-deck", "/flexible-talent"],
  ["/skill-endorsement", "/flexible-talent"],
  ["/experiences", "/flexible-talent"],
  ["/legal", "/legal/privacy"],
  // Renamed POCs.
  ["/poc-library/machine-health-monitoring", "/poc-library/predictive-maintenance"],
];

const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  // Read by lib/site-lock.ts; inlined at build time so client components see the same value.
  // The site is open. To lock production to the POC Library again, set this back to
  // String(isProduction && process.env.NODE_ENV === "production").
  env: { SITE_LOCKED: "false" },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
    // POC video thumbnails.
    remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com", pathname: "/vi/**" }],
  },
  async redirects() {
    return redirectList.map(([source, destination]) => ({ source, destination, statusCode: 301 }));
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: isProduction
          ? securityHeaders
          : [...securityHeaders, { key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
