"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

export type PageNavItem = { id: string; label: string };

/**
 * A strip under the header that lists the sections of a long page and marks the one on screen.
 * Plain anchor links, so it works without JavaScript; the marker is added once the page is interactive.
 */
export function PageNav({ items }: { items: PageNavItem[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      // The line just under the strip: where an anchor link puts the top of its section.
      const line = (parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0) + 12;
      let current: string | null = null;
      for (const item of items) {
        const rect = document.getElementById(item.id)?.getBoundingClientRect();
        // The last section that has reached the line and has not yet left it.
        if (rect && rect.top <= line && rect.bottom > line) current = item.id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  // Keep the current link in view when the strip scrolls sideways on a phone.
  useEffect(() => {
    const list = listRef.current;
    const link = active ? list?.querySelector<HTMLElement>(`[data-id="${active}"]`) : null;
    if (!list || !link) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="On this page" className="txm-pagenav txm-section-dark border-y border-white/10">
      <div className="txm-container">
        <ul ref={listRef} className="txm-pagenav-list relative -mx-3 flex gap-1 overflow-x-auto">
          {items.map((item) => (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                data-id={item.id}
                aria-current={active === item.id ? "location" : undefined}
                className={cn(
                  "txm-focus-inverse block px-3 py-3.5 text-sm font-medium whitespace-nowrap text-txm-on-dark transition-colors",
                  "hover:text-white aria-[current=location]:text-txm-yellow",
                )}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
