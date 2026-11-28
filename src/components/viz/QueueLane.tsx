import { cn } from "../../lib/utils";
import type { SemanticTone } from "./StateIndicator";

export interface QueueItem {
  id: string;
  label: string;
  meta?: string;
  tone: SemanticTone;
  progress?: number;
}

export interface QueueLaneProps {
  title: string;
  items: QueueItem[];
  emptyText?: string;
  ariaLabel?: string;
}

const ITEM_TONES: Record<SemanticTone, string> = {
  active: "border-viz-active bg-(--viz-active-soft)",
  success: "border-viz-success bg-(--viz-success-soft)",
  waiting: "border-viz-waiting bg-(--viz-waiting-soft)",
  failure: "border-viz-failure bg-(--viz-failure-soft)",
  alternate: "border-viz-alternate bg-(--viz-alternate-soft)",
  inactive: "border-border bg-bg",
};

/**
 * Shared ordered queue / scheduler lane primitive for request batching,
 * message brokers, and OS run-queues.
 */
export function QueueLane({ title, items, emptyText = "Queue empty", ariaLabel }: QueueLaneProps) {
  return (
    <section
      aria-label={ariaLabel ?? title}
      className="rounded-lg border border-border bg-surface p-3"
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
          {title}
        </span>
        <span className="font-mono text-[11px] text-fg-muted tabular-nums">
          {items.length} {items.length === 1 ? "item" : "items"}
        </span>
      </div>
      {items.length === 0 ? (
        <div className="rounded border border-dashed border-border px-3 py-2 text-center font-mono text-xs text-fg-muted">
          {emptyText}
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {items.map((item, idx) => (
            <div
              key={item.id}
              className={cn(
                "min-w-[116px] flex-1 rounded-md border px-2.5 py-1.5 sm:flex-initial",
                ITEM_TONES[item.tone],
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-xs font-semibold text-fg tabular-nums">
                  {idx + 1}. {item.label}
                </span>
              </div>
              {item.meta && (
                <div className="mt-0.5 font-mono text-[11px] text-fg-muted tabular-nums">
                  {item.meta}
                </div>
              )}
              {typeof item.progress === "number" && (
                <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full bg-primary transition-[width]"
                    style={{ width: `${Math.max(0, Math.min(100, item.progress * 100))}%` }}
                  />
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
