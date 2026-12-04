import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";
import { site } from "@/content/site";
import { pocLibraryPath } from "@/lib/pocs";
import { isOpenPath, siteLocked } from "@/lib/site-lock";

// G-11. The page is noindex and has no meta description (G-06).
export const metadata: Metadata = {
  title: { absolute: "Page Not Found · TalentXM" },
  robots: { index: false, follow: true },
};

// While the site is locked the POC Library is the only place to send people.
const homeLink = siteLocked ? { label: "Go to the POC Library", href: pocLibraryPath } : { label: "Go to homepage", href: "/" };

export default function NotFound() {
  return (
    <section className="txm-under-header flex min-h-[70vh] items-center bg-txm-base">
      <div className="txm-container py-20">
        <p className="txm-small font-semibold text-txm-yellow">404</p>
        <h1 className="txm-h1 mt-3 text-white">This page doesn&apos;t exist</h1>
        <p className="txm-lede mt-4 max-w-2xl text-txm-on-dark">It may have moved, or the link may be wrong.</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={homeLink.href} tone="dark">
            {homeLink.label}
          </ButtonLink>
          {isOpenPath(site.primaryCta.href) && (
            <ButtonLink href={site.primaryCta.href} tone="dark" variant="secondary">
              {site.primaryCta.label}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}
