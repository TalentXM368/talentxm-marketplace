import { ChevronDown } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { JsonLd } from "@/components/seo/json-ld";
import type { Faq } from "@/content/types";
import { faqLd } from "@/lib/seo";
import { cn } from "@/lib/cn";

const stepColumns: Record<number, string> = {
  3: "lg:grid-cols-3",
  4: "lg:grid-cols-4",
  5: "lg:grid-cols-5",
};

/** A numbered sequence as ruled columns: "1. Title" and one line under it. The columns rise in one after another (MOTION.md: "Cascade"). */
export function NumberedSteps({
  steps,
  tone = "light",
  label,
}: {
  steps: { title: string; body: string }[];
  /** Match the section behind it. */
  tone?: "light" | "dark";
  label?: string;
}) {
  const dark = tone === "dark";
  return (
    <Reveal
      as="ol"
      stagger
      aria-label={label}
      className={cn("txm-cascade grid gap-x-8 gap-y-10 sm:grid-cols-2", stepColumns[steps.length] ?? "lg:grid-cols-4")}
    >
      {steps.map((s, i) => (
        <li key={s.title} className={cn("border-t pt-6", dark ? "border-white/15" : "border-txm-line")}>
          <h3 className={cn("txm-card-title", dark ? "text-white" : "text-txm-ink")}>
            <span className={cn("font-mono", dark ? "text-txm-yellow" : "text-txm-accent")}>{i + 1}.</span> {s.title}
          </h3>
          <p className={cn("txm-card-body mt-3", dark ? "text-txm-on-dark" : "text-txm-slate")}>{s.body}</p>
        </li>
      ))}
    </Reveal>
  );
}

/**
 * Titles that open one at a time, using native disclosure: it works without JavaScript and the browser's
 * find-in-page opens a closed item. The first item starts open.
 */
export function DisclosureList({
  items,
  name,
}: {
  items: { title: string; body: React.ReactNode }[];
  /** Groups the items so opening one closes the others. Unique per page. */
  name: string;
}) {
  return (
    <div className="max-w-3xl divide-y divide-txm-line border-y border-txm-line">
      {items.map((item, i) => (
        <details key={item.title} name={name} className="group" open={i === 0}>
          <summary className="txm-focus flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left [&::-webkit-details-marker]:hidden">
            <h3 className="text-base font-semibold text-txm-ink md:text-lg">{item.title}</h3>
            <ChevronDown
              className="h-5 w-5 shrink-0 text-txm-subtle transition-transform group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <p className="txm-body pr-10 pb-5 text-txm-slate">{item.body}</p>
        </details>
      ))}
    </div>
  );
}

/** FAQ block: a disclosure list plus FAQ structured data. */
export function FAQ({ items, withSchema = true }: { items: Faq[]; withSchema?: boolean }) {
  return (
    <>
      {withSchema && <JsonLd data={faqLd(items)} />}
      <DisclosureList name="faq" items={items.map((item) => ({ title: item.q, body: item.rich ?? item.a }))} />
    </>
  );
}

export function CheckList({ items, tone = "light" }: { items: React.ReactNode[]; tone?: "light" | "dark" }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={typeof item === "string" ? item : i} className="flex gap-3">
          <span
            className={cn(
              "mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full",
              tone === "dark" ? "bg-txm-yellow" : "bg-txm-orange",
            )}
            aria-hidden="true"
          />
          <span className={cn("txm-body", tone === "dark" ? "text-txm-on-dark" : "text-txm-slate")}>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** Short labels as pills: industries, systems. Plain text, not links. */
export function ChipList({ items, label, tone = "light" }: { items: string[]; label: string; tone?: "light" | "dark" }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2.5">
      {items.map((item) => (
        <li
          key={item}
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-semibold",
            tone === "dark" ? "border-white/20 text-white" : "border-txm-line bg-white text-txm-ink",
          )}
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
