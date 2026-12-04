"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { homeHref } from "@/lib/site-lock";

/**
 * The logo link. Goes to the home page from anywhere; on the home page itself it scrolls back to the
 * top instead (smoothly, unless the visitor prefers reduced motion; see `scroll-behavior` in globals.css).
 */
export function HomeLink({
  className,
  onNavigate,
  children,
}: {
  className?: string;
  /** Called on every click, for example to close an open menu. */
  onNavigate?: () => void;
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <Link
      href={homeHref}
      aria-label="TalentXM home"
      className={className}
      onClick={(e) => {
        onNavigate?.();
        if (pathname !== homeHref || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        window.scrollTo({ top: 0 });
        // Drop an in-page anchor such as #how-it-works, so the address matches where the visitor is.
        if (window.location.hash) history.replaceState(history.state, "", homeHref);
      }}
    >
      {children}
    </Link>
  );
}
