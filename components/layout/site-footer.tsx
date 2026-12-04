import Image from "next/image";
import Link from "next/link";
import { footerColumns, legalLinks, site } from "@/content/site";
import { isOpenPath } from "@/lib/site-lock";
import { HomeLink } from "./home-link";
import { LockedLabel } from "./locked-label";

const contactLink = "txm-focus-inverse hover:text-white";

/** Footer copy and groups from the Phase 1 Final Copy (G-03 to G-05). */
export function SiteFooter() {
  return (
    <footer className="bg-txm-base text-txm-on-dark">
      <div className="txm-container py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[minmax(0,2fr)_repeat(3,minmax(0,1fr))]">
          <div>
            <HomeLink className="txm-focus-inverse inline-block">
              <Image src="/images/brand/logo-horizontal-neutral.png" alt="TalentXM" width={893} height={220} className="h-9 w-auto" />
            </HomeLink>
            <p className="txm-small mt-5 max-w-sm">{site.description}</p>
          </div>
          {footerColumns.map((col) => (
            <div key={col.heading}>
              <h2 className="text-sm font-semibold text-white">{col.heading}</h2>
              <ul className="txm-small mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    {isOpenPath(l.href) ? (
                      <Link href={l.href} className={contactLink}>
                        {l.label}
                      </Link>
                    ) : (
                      <LockedLabel>{l.label}</LockedLabel>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="text-sm font-semibold text-white">Contact</h2>
            <ul className="txm-small mt-4 space-y-2.5">
              <li>
                Email:{" "}
                <a href={`mailto:${site.email}`} className={contactLink}>
                  {site.email}
                </a>
              </li>
              <li>
                Phone:{" "}
                <a href={site.phone.href} className={contactLink}>
                  {site.phone.display}
                </a>
              </li>
              <li>{site.location} (HQ)</li>
              <li>{site.regions}</li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noopener noreferrer" className={contactLink}>
                  Follow TalentXM on LinkedIn
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="txm-container flex flex-col gap-4 py-6 text-xs leading-5 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.copyrightYear} {site.name}. All rights reserved.
          </p>
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={contactLink}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
