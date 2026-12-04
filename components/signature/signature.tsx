import { stageLabel } from "@/content/agents";
import type { AgentStage } from "@/content/types";
import { cn } from "@/lib/cn";

// Functional status colours, not brand colours (BRANDING.md: "Status chips"). They deepen as an agent matures.
const stageStyles: Record<AgentStage, string> = {
  "in-development": "bg-slate-100 text-slate-700 border-slate-300",
  "poc-in-progress": "bg-txm-tint-bright text-txm-ink border-txm-ink/15",
  "ready-for-demo": "bg-txm-tint-cool/40 text-txm-navy border-txm-tint-cool",
  "demo-completed": "bg-sky-50 text-sky-800 border-sky-200",
  "internal-deployment": "bg-txm-tint-soft text-txm-navy border-txm-navy/15",
  "production-deployment": "bg-emerald-50 text-emerald-800 border-emerald-200",
  "commercially-available": "bg-emerald-700 text-white border-emerald-700",
};

/** An agent's stage, as labelled by Product (P-04). */
export function StageChip({ stage, className }: { stage: AgentStage; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold whitespace-nowrap",
        stageStyles[stage],
        className,
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {stageLabel(stage)}
    </span>
  );
}
