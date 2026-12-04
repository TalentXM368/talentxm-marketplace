"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { cn } from "@/lib/cn";

export interface FacetOption {
  value: string;
  label: string;
  /** Results this option would give with the other filters as they are. 0 disables it. */
  count: number;
}

/**
 * One filter as a compact button that opens its options. A dropdown under the button from 768px; a
 * sheet from the bottom of the screen below that, with a button that closes it and shows the results.
 * Long lists get their own search box. Options that would give no results are disabled, not hidden,
 * so the list does not jump while filtering.
 */
export function FacetMenu({
  label,
  options,
  selected,
  multiple = false,
  searchable = false,
  open,
  onOpenChange,
  onChange,
  resultCount,
}: {
  label: string;
  options: readonly FacetOption[];
  selected: string[];
  multiple?: boolean;
  searchable?: boolean;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (values: string[]) => void;
  /** Shown on the sheet's close button on small screens. */
  resultCount: number;
}) {
  const id = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const [term, setTerm] = useState("");

  const close = (refocus = true) => {
    onOpenChange(false);
    setTerm("");
    if (refocus) buttonRef.current?.focus();
  };

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const sheet = window.matchMedia("(max-width: 767px)").matches;
    // On a phone, focusing the search box would raise the keyboard over the list, so focus the sheet.
    if (sheet) panel?.focus({ preventScroll: true });
    else
      panel
        ?.querySelector<HTMLElement>("input:not([disabled])")
        ?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);

    // The sheet covers the page on small screens, so the page behind it must not scroll.
    const root = document.documentElement;
    const previous = root.style.overflow;
    if (sheet) root.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
      if (sheet) root.style.overflow = previous;
    };
    // close is stable enough for this effect: it only calls the latest onOpenChange.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const visible = term.trim()
    ? options.filter((o) =>
        o.label.toLowerCase().includes(term.trim().toLowerCase()),
      )
    : options;

  const toggle = (value: string) => {
    if (multiple)
      onChange(
        selected.includes(value)
          ? selected.filter((v) => v !== value)
          : [...selected, value],
      );
    else {
      onChange(selected.includes(value) ? [] : [value]);
      // One choice is the whole job of a single-select filter, so it closes on desktop. The sheet stays
      // open so the visitor sees the new count before going back to the results.
      if (!window.matchMedia("(max-width: 767px)").matches) close();
    }
  };

  const summary =
    selected.length === 0
      ? null
      : selected.length === 1
        ? options.find((o) => o.value === selected[0])?.label
        : `${selected.length} selected`;

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={`${id}-panel`}
        onClick={() => (open ? close() : onOpenChange(true))}
        className={cn(
          "txm-focus inline-flex min-h-11 max-w-[17rem] items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors",
          selected.length > 0
            ? "border-transparent bg-txm-base text-white"
            : "border-txm-line bg-white text-txm-ink hover:border-txm-navy/30",
        )}
      >
        <span>{label}</span>
        {summary && (
          <span className="truncate font-normal text-txm-on-dark">
            {summary}
          </span>
        )}
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 transition-transform",
            open && "rotate-180",
          )}
          aria-hidden="true"
        />
      </button>

      {open && (
        <>
          <div
            className="fixed inset-0 z-[60] bg-txm-base/50 md:hidden"
            aria-hidden="true"
            onClick={() => close(false)}
          />
          <div
            ref={panelRef}
            id={`${id}-panel`}
            role="dialog"
            tabIndex={-1}
            aria-label={`Filter by ${label.toLowerCase()}`}
            className="fixed inset-x-0 bottom-0 z-[70] flex outline-none max-h-[80svh] flex-col overflow-hidden rounded-t-[var(--txm-radius-lg)] bg-white shadow-[var(--txm-shadow-elev)] md:absolute md:inset-x-auto md:bottom-auto md:left-0 md:top-[calc(100%+8px)] md:max-h-[min(60vh,440px)] md:w-80 md:z-30 md:rounded-[var(--txm-radius-md)] md:border md:border-txm-line"
          >
            <div className="flex items-center justify-between gap-3 border-b border-txm-line px-5 py-4 md:hidden">
              <p className="font-display text-lg font-semibold text-txm-ink">
                {label}
              </p>
              <button
                type="button"
                onClick={() => close()}
                aria-label="Close"
                className="txm-focus -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-txm-slate hover:bg-txm-light"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {searchable && (
              <label className="relative block border-b border-txm-line p-3">
                <span className="sr-only">Search {label.toLowerCase()}</span>
                <Search
                  className="pointer-events-none absolute top-1/2 left-6 h-4 w-4 -translate-y-1/2 text-txm-subtle"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  placeholder={`Find a ${label.toLowerCase()}`}
                  className="txm-focus w-full rounded-lg border border-txm-line bg-txm-light py-2.5 pr-3 pl-10 text-[16px] text-txm-ink placeholder:text-txm-subtle md:text-[15px]"
                />
              </label>
            )}

            {/* The scroll area is a div: a fieldset does not shrink as a flex item, so a long list ran out of the panel. */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
              <fieldset className="p-2">
                <legend className="sr-only">{label}</legend>
                {visible.length === 0 && (
                  <p className="txm-small px-3 py-4 text-txm-subtle">
                    No {label.toLowerCase()} matches “{term.trim()}”.
                  </p>
                )}
                {visible.map((o) => {
                  const checked = selected.includes(o.value);
                  const disabled = !checked && o.count === 0;
                  return (
                    <label
                      key={o.value}
                      className={cn(
                        "flex min-h-11 cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-[15px] transition-colors",
                        checked
                          ? "bg-txm-light font-semibold text-txm-ink"
                          : "text-txm-ink hover:bg-txm-light",
                        disabled &&
                          "cursor-not-allowed text-txm-subtle hover:bg-transparent",
                      )}
                    >
                      <input
                        type={multiple ? "checkbox" : "radio"}
                        name={multiple ? undefined : `${id}-choice`}
                        checked={checked}
                        disabled={disabled}
                        onChange={() => toggle(o.value)}
                        // Radios cannot be unchecked by clicking, so a click on the chosen one clears it.
                        onClick={() => !multiple && checked && toggle(o.value)}
                        className="peer sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center border transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-txm-navy",
                          multiple ? "rounded-[5px]" : "rounded-full",
                          checked
                            ? "border-txm-base bg-txm-base text-white"
                            : "border-txm-navy/25 bg-white",
                        )}
                      >
                        {checked && (
                          <Check className="h-3.5 w-3.5" strokeWidth={3} />
                        )}
                      </span>
                      <span className="flex-1">{o.label}</span>
                      <span className="text-sm tabular-nums text-txm-subtle">
                        {o.count}
                      </span>
                    </label>
                  );
                })}
              </fieldset>
            </div>

            <div className="flex items-center gap-3 border-t border-txm-line p-3">
              <button
                type="button"
                onClick={() => onChange([])}
                disabled={selected.length === 0}
                className="txm-focus min-h-11 rounded-full px-4 text-sm font-semibold text-txm-accent disabled:text-txm-subtle"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => close()}
                className="txm-focus ml-auto min-h-11 flex-1 rounded-full bg-txm-base px-5 text-sm font-semibold text-white md:hidden"
              >
                Show {resultCount} {resultCount === 1 ? "POC" : "POCs"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
