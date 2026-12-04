import { ArrowUpRight, CalendarDays, Mail, MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/forms/lead-form";
import { Hero } from "@/components/sections/hero";
import { JsonLd } from "@/components/seo/json-ld";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

// Contact page, sections C-01 to C-08 of the Phase 1 Final Copy.

export const metadata = pageMetadata({
  title: "Talk to TalentXM · Contact Us",
  description:
    "Tell us what you want to automate, build or staff. A TalentXM team member replies with clear next steps.",
  path: "/contact",
  absoluteTitle: true,
});

const contactLink = "txm-focus txm-body text-txm-accent underline underline-offset-2 hover:text-txm-base";
const icon = "h-5 w-5 text-txm-accent";

function Way({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-txm-line pt-6">
      {icon}
      <h3 className="mt-3 font-semibold text-txm-ink">{title}</h3>
      <div className="txm-body mt-1 text-txm-slate">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Talk to TalentXM",
          url: `${site.url}/contact`,
        }}
      />
      <Hero
        title="Let's talk about your next move with AI"
        lede="Tell us what you want to automate, build or staff. We will reply within one business day."
        breadcrumbs={[{ label: "Contact", href: "/contact" }]}
      />

      <div className="txm-section txm-section-light">
        <div className="txm-container grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)] lg:gap-16">
          <section aria-labelledby="form-title">
            <h2 id="form-title" className="txm-h2 text-txm-ink">
              Send us a message
            </h2>
            <div className="mt-8 rounded-2xl border border-txm-line bg-white p-6 shadow-txm-card md:p-8">
              <LeadForm formId="F-01" sourcePage="/contact" />
            </div>
          </section>

          <section aria-labelledby="other-title">
            <h2 id="other-title" className="txm-h3 text-txm-ink">
              Prefer another way?
            </h2>
            <div className="mt-8 space-y-6">
              <Way icon={<Mail className={icon} aria-hidden="true" />} title="Email">
                <a href={`mailto:${site.email}`} className={contactLink}>
                  {site.email}
                </a>
              </Way>
              <Way icon={<Phone className={icon} aria-hidden="true" />} title="Phone">
                <a href={site.phone.href} className={contactLink}>
                  {site.phone.display}
                </a>
              </Way>
              <Way icon={<MapPin className={icon} aria-hidden="true" />} title="Where we work">
                Headquartered in Columbus, Ohio, with teams across the US, LATAM and India.
              </Way>
              <div className="border-t border-txm-line pt-6">
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="txm-focus inline-flex items-center gap-2 font-semibold text-txm-accent hover:text-txm-base"
                >
                  Follow TalentXM on LinkedIn
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>

        {/* Shown once the Zoho Bookings link is set in content/site.ts (C-08). */}
        {site.bookingUrl && (
          <section aria-labelledby="booking-title" className="txm-container mt-16">
            <div className="border-t border-txm-line pt-8">
              <CalendarDays className={icon} aria-hidden="true" />
              <h3 id="booking-title" className="mt-3 font-semibold text-txm-ink">
                Book a call
              </h3>
              <p className="txm-body mt-1 text-txm-slate">Pick a time that suits you.</p>
              <iframe
                src={site.bookingUrl}
                title="Book a call with TalentXM"
                loading="lazy"
                className="mt-6 h-[720px] w-full rounded-2xl border border-txm-line bg-white"
              />
            </div>
          </section>
        )}
      </div>
    </>
  );
}
