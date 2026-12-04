"use client";

import { useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { FacetMenu, type FacetOption } from "@/components/catalog/facet-menu";
import type { Poc } from "@/content/types";
import { getPocs, pocAgent, pocLabels, pocTechnologies, usedBusinessFunctions, usedPocCategories, usedTechnologies } from "@/lib/pocs";
import { PocGrid } from "./poc-card";

type Facet = "category" | "function" | "tech";

interface Filters {
  category: string[];
  function: string[];
  tech: string[];
  q: string;
}

/** Everything a keyword can match: title, summary, problem, industry and function names, technologies, agent. */
function haystack(poc: Poc) {
  return [
    poc.title,
    poc.summary,
    poc.problem,
    ...pocLabels(poc),
    ...pocTechnologies(poc).map((t) => t.name),
    pocAgent(poc)?.name ?? "",
  ]
    .join(" ")
    .toLowerCase();
}

/** Every word of the query has to appear somewhere, in any order: "eligibility copilot" finds the POC. */
function matches(poc: Poc, f: Filters, skip?: Facet) {
  if (skip !== "category" && f.category.length && !poc.categories.some((c) => f.category.includes(c))) return false;
  if (skip !== "function" && f.function.length && !poc.functions.some((x) => f.function.includes(x))) return false;
  if (skip !== "tech" && f.tech.length && !poc.technologies.some((t) => f.tech.includes(t))) return false;
  const words = f.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length) {
    const text = haystack(poc);
    if (!words.every((w) => text.includes(w))) return false;
  }
  return true;
}

const list = (v: string | null) => v?.split(",").filter(Boolean) ?? [];

/**
 * POC Library: a keyword search and three compact filters (industry, business function, technology).
 * State lives in the query string, so a filtered view can be shared. Each option shows how many POCs
 * it would give with the other filters as they are, and the active filters show as removable chips.
 */
export function PocLibrary() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const [query, setQuery] = useState(searchParams.get("q") ?? "");
  const [openMenu, setOpenMenu] = useState<Facet | null>(null);

  const filters: Filters = {
    category: list(searchParams.get("category")),
    function: list(searchParams.get("function")),
    tech: list(searchParams.get("tech")),
    q: query,
  };

  const all = getPocs();
  const results = all.filter((p) => matches(p, filters));

  /** Count per option with every other filter applied, so the numbers say what a click will give. */
  function facet(key: Facet, source: { slug: string; name: string }[], field: (p: Poc) => string[]): FacetOption[] {
    const pool = all.filter((p) => matches(p, filters, key));
    return source
      .map((o) => ({ value: o.slug, label: o.name, count: pool.filter((p) => field(p).includes(o.slug)).length }))
      .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label));
  }

  const facets: { key: Facet; label: string; multiple: boolean; searchable: boolean; options: FacetOption[] }[] = [
    { key: "category", label: "Industry", multiple: false, searchable: false, options: facet("category", usedPocCategories(), (p) => p.categories) },
    { key: "function", label: "Business function", multiple: false, searchable: false, options: facet("function", usedBusinessFunctions(), (p) => p.functions) },
    { key: "tech", label: "Technology", multiple: true, searchable: true, options: facet("tech", usedTechnologies(), (p) => p.technologies) },
  ];

  function update(changes: Partial<Record<Facet | "q", string[] | string | null>>) {
    const next = new URLSearchParams(searchParams.toString());
    for (const [key, value] of Object.entries(changes)) {
      const v = Array.isArray(value) ? value.join(",") : value;
      if (v) next.set(key, v);
      else next.delete(key);
    }
    const qs = next.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  function clear() {
    setQuery("");
    setOpenMenu(null);
    router.replace(pathname, { scroll: false });
  }

  const chips = facets.flatMap((f) =>
    filters[f.key].map((value) => ({
      key: f.key,
      value,
      label: f.options.find((o) => o.value === value)?.label ?? value,
    })),
  );
  const filtered = chips.length > 0 || query.trim().length > 0;

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="relative block lg:max-w-md lg:flex-1">
          <span className="sr-only">Search POCs</span>
          <Search
            className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-txm-subtle"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              update({ q: e.target.value.trim() || null });
            }}
            placeholder="Search workflows, systems or tools"
            className="txm-focus min-h-12 w-full rounded-full border border-txm-line bg-white py-3 pr-4 pl-11 text-[16px] text-txm-ink placeholder:text-txm-subtle"
          />
        </label>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filters">
          {facets.map((f) =>
            f.options.length > 0 ? (
              <FacetMenu
                key={f.key}
                label={f.label}
                options={f.options}
                selected={filters[f.key]}
                multiple={f.multiple}
                searchable={f.searchable}
                open={openMenu === f.key}
                onOpenChange={(o) => setOpenMenu(o ? f.key : null)}
                onChange={(v) => update({ [f.key]: v })}
                resultCount={results.length}
              />
            ) : null,
          )}
        </div>
      </div>

      <div className="mt-6 mb-6 flex flex-wrap items-center gap-2">
        <p className="txm-small mr-2 text-txm-slate" aria-live="polite">
          {filtered ? `${results.length} of ${all.length} POCs` : `${all.length} POCs`}
        </p>
        {chips.map((c) => (
          <button
            key={`${c.key}-${c.value}`}
            type="button"
            onClick={() => update({ [c.key]: filters[c.key].filter((v) => v !== c.value) })}
            className="txm-focus inline-flex min-h-9 items-center gap-1.5 rounded-full bg-txm-tint-cool/50 py-1.5 pr-2.5 pl-3.5 text-sm font-semibold text-txm-navy hover:bg-txm-tint-cool"
            aria-label={`Remove filter: ${c.label}`}
          >
            {c.label}
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        ))}
        {filtered && (
          <button
            type="button"
            onClick={clear}
            className="txm-focus txm-small relative ml-1 font-semibold text-txm-accent after:absolute after:-inset-y-3 after:-inset-x-1 after:content-[''] hover:text-txm-base"
          >
            Clear all
          </button>
        )}
      </div>

      {results.length > 0 ? (
        <PocGrid items={results} />
      ) : (
        <div className="rounded-2xl border border-dashed border-txm-line bg-white p-10 text-center">
          <p className="font-semibold text-txm-ink">No POCs match these filters.</p>
          <p className="txm-small mt-2 text-txm-slate">
            Try fewer words or another filter, or tell us about the workflow you have in mind.
          </p>
          <button
            type="button"
            onClick={clear}
            className="txm-focus txm-small mt-4 font-semibold text-txm-accent hover:text-txm-base"
          >
            Show all POCs
          </button>
        </div>
      )}
    </div>
  );
}
