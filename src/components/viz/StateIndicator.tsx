import { AlertTriangle, CheckCircle2, CircleDot, Clock, MinusCircle, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

export type SemanticTone = "active" | "success" | "waiting" | "failure" | "alternate" | "inactive";

const TONE_MAP: Record<
  SemanticTone,
  {
    classes: string;
    Icon: typeof CircleDot;
  }
> = {
  active: {
    classes: "border-[var(--viz-active)]/40 bg-[var(--viz-active-soft)] text-[var(--viz-active)]",
    Icon: CircleDot,
  },
  success: {
    classes:
      "border-[var(--viz-success)]/40 bg-[var(--viz-success-soft)] text-[var(--viz-success)]",
    Icon: CheckCircle2,
  },
  waiting: {
    classes:
      "border-[var(--viz-waiting)]/45 bg-[var(--viz-waiting-soft)] text-[var(--viz-waiting)]",
    Icon: Clock,
  },
  failure: {
    classes:
      "border-[var(--viz-failure)]/45 bg-[var(--viz-failure-soft)] text-[var(--viz-failure)]",
    Icon: AlertTriangle,
  },
  alternate: {
    classes:
      "border-[var(--viz-alternate)]/40 bg-[var(--viz-alternate-soft)] text-[var(--viz-alternate)]",
    Icon: Sparkles,
  },
  inactive: {
    classes: "border-border bg-bg text-[var(--viz-inactive)]",
    Icon: MinusCircle,
  },
};

/** Accessible semantic state pill pairing color with iconography and explicit text. */
export function StateIndicator({
  tone,
  label,
  className,
}: {
  tone: SemanticTone;
  label: string;
  className?: string;
}) {
  const { classes, Icon } = TONE_MAP[tone];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium",
        classes,
        className,
      )}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}
