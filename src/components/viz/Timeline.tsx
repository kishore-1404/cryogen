import { motion } from "motion/react";
import { CRYOGEN_SNAP } from "@/lib/motion";
import type { LockTimelineEvent } from "@/lib/simulations/distributed-locks";
import { cn } from "@/lib/utils";

const KIND_COLOR: Record<LockTimelineEvent["kind"], string> = {
  acquire: "border-[var(--viz-active)] bg-[var(--viz-active-soft)] text-[var(--viz-active)]",
  pause: "border-[var(--viz-waiting)] bg-[var(--viz-waiting-soft)] text-[var(--viz-waiting)]",
  expire: "border-[var(--viz-inactive)] bg-bg text-fg-muted",
  "write-ok": "border-[var(--viz-success)] bg-[var(--viz-success-soft)] text-[var(--viz-success)]",
  "write-corrupt":
    "border-[var(--viz-failure)] bg-[var(--viz-failure-soft)] text-[var(--viz-failure)]",
  "write-rejected":
    "border-[var(--viz-success)] bg-[var(--viz-success-soft)] text-[var(--viz-success)]",
};

const ACTOR_LABEL: Record<LockTimelineEvent["actor"], string> = {
  "client-a": "Client A",
  "lock-service": "Lock Service",
  "client-b": "Client B",
  storage: "Storage",
};

/** Deterministic multi-actor event timeline visualization. */
export function Timeline({
  events,
  activeIndex,
  onSelect,
}: {
  events: LockTimelineEvent[];
  activeIndex?: number;
  onSelect?: (index: number) => void;
}) {
  return (
    <ol className="space-y-2 font-sans" aria-label="Simulation event timeline">
      {events.map((evt, idx) => {
        const isActive = activeIndex === idx;
        const isFuture = activeIndex !== undefined && idx > activeIndex;
        return (
          <li key={evt.id}>
            <motion.button
              type="button"
              layout
              transition={CRYOGEN_SNAP}
              aria-current={isActive ? "step" : undefined}
              onClick={() => onSelect?.(idx)}
              className={cn(
                "flex w-full flex-col gap-1.5 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer sm:flex-row sm:items-start sm:gap-3",
                isActive
                  ? "border-primary bg-surface-elevated"
                  : "border-border bg-bg/50 hover:bg-surface-elevated",
                isFuture && "opacity-55",
              )}
            >
              <div className="flex items-center gap-3 sm:shrink-0">
                <span className="w-12 font-mono text-[11px] text-fg-muted tabular-nums">
                  {evt.timeMs}ms
                </span>
                <span className="w-24 font-mono text-[11px] font-semibold text-fg">
                  {ACTOR_LABEL[evt.actor]}
                </span>
              </div>
              <span
                className={cn(
                  "rounded border px-2 py-0.5 text-xs font-medium",
                  KIND_COLOR[evt.kind],
                )}
              >
                {evt.label}
              </span>
            </motion.button>
          </li>
        );
      })}
    </ol>
  );
}
