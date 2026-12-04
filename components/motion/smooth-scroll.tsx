"use client";

import { useEffect } from "react";

/**
 * Soft wheel scrolling (MOTION.md: "Soft scroll"). A mouse wheel moves the page in steps; this eases the
 * page towards where the wheel is heading instead. The page still scrolls natively: the scrollbar, keyboard,
 * touch, trackpads and anchor links are untouched, and nothing runs with reduced motion.
 */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let target = 0;
    let current = 0;
    let frame = 0;
    let last = 0;

    const stop = () => {
      if (frame) cancelAnimationFrame(frame);
      frame = 0;
    };

    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      current += (target - current) * (1 - Math.exp(-dt / 120));
      if (Math.abs(target - current) < 0.5) {
        window.scrollTo({ top: target, behavior: "instant" });
        frame = 0;
        return;
      }
      window.scrollTo({ top: current, behavior: "instant" });
      frame = requestAnimationFrame(tick);
    };

    /** True when something under the pointer scrolls by itself, or the page is locked (open menu). */
    const handledElsewhere = (start: EventTarget | null) => {
      if (getComputedStyle(document.body).overflowY === "hidden") return true;
      if (getComputedStyle(document.documentElement).overflowY === "hidden") return true;
      for (let el = start as HTMLElement | null; el && el !== document.body; el = el.parentElement) {
        if (el.scrollHeight <= el.clientHeight + 1) continue;
        const overflow = getComputedStyle(el).overflowY;
        if (overflow === "auto" || overflow === "scroll") return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      const delta = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * window.innerHeight : e.deltaY;
      // Trackpads send many small moves and are already smooth: leave them to the browser.
      if (e.deltaMode === 0 && Math.abs(delta) < 50) {
        stop();
        return;
      }
      if (handledElsewhere(e.target)) return;

      e.preventDefault();
      if (!frame) current = target = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      target = Math.max(0, Math.min(max, target + delta));
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    // Any other way of scrolling takes over at once.
    window.addEventListener("pointerdown", stop);
    window.addEventListener("keydown", stop);
    window.addEventListener("touchstart", stop, { passive: true });
    return () => {
      stop();
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("pointerdown", stop);
      window.removeEventListener("keydown", stop);
      window.removeEventListener("touchstart", stop);
    };
  }, []);

  return null;
}
