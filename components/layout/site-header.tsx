"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { mainNav, site } from "@/content/site";
import { cn } from "@/lib/cn";
import { isOpenPath } from "@/lib/site-lock";
import { HomeLink } from "./home-link";
import { LockedLabel } from "./locked-label";

const showPrimaryCta = isOpenPath(site.primaryCta.href);

const isCurrent = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const pathname = usePathname();
  const closeMobile = useCallback(() => setMobileOpen(false), []);

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        // Anchored during page transitions so only the content moves (MOTION.md).
        style={{ viewTransitionName: "site-header" }}
        // Transparent over the hero at the top of the page; a solid bar once the page scrolls (BRANDING.md).
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,box-shadow] duration-300",
          condensed
            ? "border-white/10 bg-txm-base/90 shadow-txm-elev backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
        <div
          className={cn(
            "txm-container flex items-center justify-between gap-6 transition-[height]",
            condensed ? "h-16" : "h-[72px]",
          )}
        >
          <HomeLink className="txm-focus-inverse shrink-0">
            <Image src="/images/brand/logo-horizontal-neutral.png" alt="TalentXM" width={893} height={220} priority className="h-9 w-auto" />
          </HomeLink>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1 xl:gap-2">
              {mainNav.map((l) => (
                <li key={l.href}>
                  {isOpenPath(l.href) ? (
                    <Link
                      href={l.href}
                      aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
                      className={cn(
                        navItemClass,
                        "txm-focus-inverse transition-colors hover:text-white aria-[current=page]:text-txm-yellow",
                      )}
                    >
                      {l.label}
                    </Link>
                  ) : (
                    <LockedLabel className={navItemClass}>{l.label}</LockedLabel>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {showPrimaryCta && (
              <Link
                href={site.primaryCta.href}
                className="txm-focus-inverse hidden shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-txm-base transition-colors hover:bg-txm-neutral sm:inline-flex"
              >
                {site.primaryCta.label}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            )}
            <button
              type="button"
              className="txm-focus-inverse inline-flex h-11 w-11 items-center justify-center rounded-full text-white hover:bg-white/10 lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && <MobileMenu pathname={pathname} onClose={closeMobile} />}
    </>
  );
}

const navItemClass = "inline-block rounded-md px-3 py-2 text-[15px] font-medium whitespace-nowrap text-white/85";

/** Full-screen mobile menu: the five pages and a pinned call to action, focus trapped while open. */
function MobileMenu({ pathname, onClose }: { pathname: string; onClose: () => void }) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    const panel = panelRef.current;
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>("a[href], button") ?? []).filter((el) => el.offsetParent !== null);
    focusables()[0]?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, [onClose]);

  const linkClass = "block rounded-lg px-3 py-3.5 text-lg font-semibold text-txm-ink";

  return (
    <div
      id="mobile-menu"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="fixed inset-0 z-50 flex flex-col bg-white lg:hidden"
    >
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-txm-line px-4">
        <p id={titleId} className="sr-only">
          Menu
        </p>
        <HomeLink onNavigate={onClose} className="txm-focus">
          <Image src="/images/brand/logo-horizontal-navy.png" alt="TalentXM" width={893} height={220} className="h-8 w-auto" />
        </HomeLink>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="txm-focus inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-slate-100"
        >
          <X className="h-6 w-6" aria-hidden="true" />
        </button>
      </div>

      <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-4 py-4">
        <ul>
          {mainNav.map((l) => (
            <li key={l.href}>
              {isOpenPath(l.href) ? (
                <Link
                  href={l.href}
                  onNavigate={onClose}
                  aria-current={isCurrent(pathname, l.href) ? "page" : undefined}
                  className={cn(linkClass, "txm-focus hover:bg-slate-50 aria-[current=page]:text-txm-accent")}
                >
                  {l.label}
                </Link>
              ) : (
                <LockedLabel className={linkClass}>{l.label}</LockedLabel>
              )}
            </li>
          ))}
        </ul>
      </nav>

      {showPrimaryCta && (
        <div className="shrink-0 border-t border-txm-line p-4">
          <Link
            href={site.primaryCta.href}
            onNavigate={onClose}
            className="txm-focus flex w-full items-center justify-center gap-2 rounded-lg bg-txm-base px-6 py-3.5 font-semibold text-white"
          >
            {site.primaryCta.label}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      )}
    </div>
  );
}
