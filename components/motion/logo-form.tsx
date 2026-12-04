"use client";

import { useEffect, useId, useRef } from "react";
import { markPaths, markViewBox } from "@/components/brand/mark-paths";
import { startLogoForm } from "./logo-form-gl";
import { cn } from "@/lib/cn";

/** How bright each placement is: the hero is the strongest; the closing band and interior heroes step back. */
const defaultIntensity = { hero: 0.8, closing: 0.55, soft: 0.85 } as const;

/**
 * Each closed contour of the mark as its own path, so the draw-in traces all of them at once
 * instead of one after another. A relative "m" after "Z" starts from the previous contour's start point.
 */
const drawPaths = markPaths.flatMap((d) => {
  let x = 0;
  let y = 0;
  return d
    .split(/z/i)
    .filter((part) => part.trim())
    .map((part) => {
      const [dx, dy] = (part.match(/-?\d*\.?\d+/g) ?? []).map(Number);
      x += dx;
      y += dy;
      const rest = part.replace(/^\s*m\s*-?\d*\.?\d+\s*,?\s*-?\d*\.?\d+/, "");
      return `M${x},${y}${rest}Z`;
    });
});

/**
 * The logo form (MOTION.md: "Logo form"): the TalentXM mark at hero scale, its brand colours
 * blending inside it and glowing against deep navy.
 *
 * It opens as an outline that draws itself, then lights up: the WebGL form fades in over the lines.
 * It is drawn in WebGL: it breathes, catches light from the pointer and recedes
 * as the page scrolls. An inline SVG is always in the HTML but stays hidden while WebGL starts (CSS,
 * `scripting: enabled`); it shows only without JavaScript, without WebGL (`data-gl="off"`) and with
 * reduced motion. `data-gl` is also what `HeroGate` waits for before the hero text comes in.
 *
 * `tone` sets the placement: `hero` (home, clear of the header and bleeding into the next section),
 * `closing` (the home closing band) and `soft` (interior heroes and closing bands, further right).
 * `intensity` (0 to 1) dims it without touching the layout. Decorative only; hidden from assistive technology.
 */
export function LogoForm({
  tone = "hero",
  intensity,
  className,
}: {
  tone?: "hero" | "closing" | "soft";
  intensity?: number;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const boxRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const id = (name: string) => `${name}-${uid}`;
  const strength = Math.min(1, Math.max(0, intensity ?? defaultIntensity[tone]));

  useEffect(() => {
    const root = rootRef.current;
    const box = boxRef.current;
    const canvas = canvasRef.current;
    if (!root || !box || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fallBack = () => root.setAttribute("data-gl", "off");
    let cancelled = false;
    const form = startLogoForm({
      root,
      box,
      canvas,
      intensity: strength,
      onReady: () => {
        root.setAttribute("data-gl", "on");
        // Light up only once the outline has finished drawing, however early WebGL is ready.
        const drawing = Array.from(box.querySelectorAll(".txm-form-draw path")).flatMap((path) =>
          path.getAnimations().map((animation) => animation.finished),
        );
        Promise.allSettled(drawing).then(() => {
          if (cancelled) return;
          root.setAttribute("data-lit", "");
          form?.light();
        });
      },
      onLost: fallBack,
    });
    if (!form) fallBack();
    // If the first frame has not arrived after a moment, show the still form rather than nothing.
    const guard = window.setTimeout(() => {
      if (root.getAttribute("data-gl") !== "on") fallBack();
    }, 2500);

    return () => {
      cancelled = true;
      window.clearTimeout(guard);
      form?.stop();
      root.removeAttribute("data-gl");
      root.removeAttribute("data-lit");
    };
  }, [strength]);

  const { x, y, w, h } = markViewBox;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-tone={tone}
      className={cn("txm-form", className)}
      style={{ "--form-intensity": strength } as React.CSSProperties}
    >
      <canvas ref={canvasRef} className="txm-form-canvas" />
      <div ref={boxRef} className="txm-form-box" style={{ aspectRatio: `${w} / ${h}` }}>
        {/* No non-scaling-stroke here: in Chrome it breaks the pathLength dashes and leaves gaps in the line. */}
        {/* The outline that draws first; the lit form then comes in over it (MOTION.md: "Logo form"). */}
        <svg viewBox={`${x} ${y} ${w} ${h}`} className="txm-form-draw" focusable="false">
          {drawPaths.map((d) => (
            <path key={d} d={d} pathLength={1} />
          ))}
        </svg>
        <svg viewBox={`${x} ${y} ${w} ${h}`} className="txm-form-svg" focusable="false">
          <defs>
            <linearGradient id={id("blend")} x1="0.1" y1="0.15" x2="0.95" y2="0.9">
              <stop offset="0" style={{ stopColor: "var(--txm-brand-teal)" }} />
              <stop offset="0.48" style={{ stopColor: "var(--txm-brand-yellow)" }} />
              <stop offset="1" style={{ stopColor: "var(--txm-brand-orange)" }} />
            </linearGradient>
            <filter id={id("glow")} x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3.2" />
            </filter>
          </defs>
          <g filter={`url(#${id("glow")})`} opacity="0.6">
            {markPaths.map((d) => (
              <path key={d} d={d} fillRule="evenodd" fill={`url(#${id("blend")})`} />
            ))}
          </g>
          <g>
            {markPaths.map((d) => (
              <path key={d} d={d} fillRule="evenodd" fill={`url(#${id("blend")})`} fillOpacity="0.82" />
            ))}
          </g>
          <g fill="none" style={{ stroke: "var(--txm-tint-bright)" }} strokeWidth="0.45" strokeOpacity="0.7">
            {markPaths.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
