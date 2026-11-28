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
        return (
          <li key={evt.id}>
            <motion.button
              type="button"
              layout
              transition={CRYOGEN_SNAP}
              onClick={() => onSelect?.(idx)}
              className={cn(
                "flex w-full items-start gap-3 rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer",
                isActive
                  ? "border-primary bg-surface-elevated"
                  : "border-border bg-bg/50 hover:bg-surface-elevated",
              )}
            >
              <span className="mt-0.5 w-14 shrink-0 font-mono text-[11px] text-fg-muted tabular-nums">
                {evt.timeMs}ms
              </span>
              <span className="w-24 shrink-0 font-mono text-[11px] font-semibold text-fg">
                {ACTOR_LABEL[evt.actor]}
              </span>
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
