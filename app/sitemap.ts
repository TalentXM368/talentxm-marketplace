import type { MetadataRoute } from "next";
import { industryAgentsPath } from "@/content/industries";
import { legalPages } from "@/content/legal";
import { getPocs, pocLibraryPath, pocPath } from "@/lib/pocs";
import { site } from "@/content/site";
import { isOpenPath } from "@/lib/site-lock";

// The Phase 1 pages, the legal pages and the POC Library. Noindex pages are excluded.
const lastModified = "2026-12-04";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/ai-agents",
    industryAgentsPath,
    "/flexible-talent",
    "/about",
    "/contact",
    pocLibraryPath,
    ...getPocs().map((p) => pocPath(p.slug)),
    ...legalPages.map((p) => `/legal/${p.slug}`),
  ];

  // Pages locked while the site is under development (lib/site-lock.ts) stay out of the sitemap.
  return paths.filter(isOpenPath).map((path) => ({
    url: `${site.url}${path === "/" ? "" : path}`,
    lastModified,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : path.split("/").length === 2 ? 0.8 : 0.6,
  }));
}
