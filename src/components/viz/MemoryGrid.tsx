import { cn } from "../../lib/utils";
import type { SemanticTone } from "./StateIndicator";

export interface MemoryCell {
  id: string;
  label: string;
  sublabel?: string;
  badge?: string;
  tone: SemanticTone;
  details?: string;
}

export interface MemoryGridProps {
  title?: string;
  cells: MemoryCell[];
  columns?: number;
  selectedId?: string | null;
  onSelect?: (id: string) => void;
  ariaLabel?: string;
}

const TONE_CLASSES: Record<SemanticTone, string> = {
  active: "border-viz-active bg-(--viz-active-soft) text-fg",
  success: "border-viz-success bg-(--viz-success-soft) text-fg",
  waiting: "border-viz-waiting bg-(--viz-waiting-soft) text-fg",
  failure: "border-viz-failure bg-(--viz-failure-soft) text-fg",
  alternate: "border-viz-alternate bg-(--viz-alternate-soft) text-fg",
  inactive: "border-border bg-bg text-fg-muted",
};

const BADGE_CLASSES: Record<SemanticTone, string> = {
  active: "bg-viz-active text-primary-fg",
  success: "bg-viz-success text-primary-fg",
  waiting: "bg-viz-waiting text-primary-fg",
  failure: "bg-viz-failure text-primary-fg",
  alternate: "bg-viz-alternate text-primary-fg",
  inactive: "border border-border bg-surface text-fg",
};

/**
 * Shared memory-block / cache-line / KV-page grid primitive.
 * Pairs Cobalt & Paper semantic borders with explicit text badges.
 */
export function MemoryGrid({
  title,
  cells,
  columns = 4,
  selectedId,
  onSelect,
  ariaLabel = "Memory block grid",
}: MemoryGridProps) {
  return (
    <div className="space-y-2">
      {title && (
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
          {title}
        </div>
      )}
      <fieldset
        aria-label={ariaLabel}
        className="m-0 grid gap-2 border-0 p-0"
        style={{
          gridTemplateColumns: `repeat(${Math.min(columns, Math.max(1, cells.length))}, minmax(0, 1fr))`,
        }}
      >
        {cells.map((cell) => {
          const isSelected = selectedId === cell.id;
          return (
            <button
              key={cell.id}
              type="button"
              onClick={() => onSelect?.(cell.id)}
              aria-pressed={onSelect ? isSelected : undefined}
              title={cell.details}
              className={cn(
                "flex flex-col items-start justify-between rounded-lg border p-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-primary",
                TONE_CLASSES[cell.tone],
                isSelected && "ring-2 ring-primary ring-offset-1 ring-offset-surface",
                onSelect ? "cursor-pointer hover:brightness-95" : "cursor-default",
              )}
            >
              <div className="flex w-full items-center justify-between gap-1.5">
                <span className="truncate font-mono text-xs font-semibold tabular-nums">
                  {cell.label}
                </span>
                {cell.badge && (
                  <span
                    className={cn(
                      "shrink-0 rounded px-1.5 py-0.5 font-mono text-[10px] font-semibold uppercase",
                      BADGE_CLASSES[cell.tone],
                    )}
                  >
                    {cell.badge}
                  </span>
                )}
              </div>
              {cell.sublabel && (
                <span className="mt-1 truncate font-mono text-[11px] text-fg-muted tabular-nums">
                  {cell.sublabel}
                </span>
              )}
            </button>
          );
        })}
      </fieldset>
    </div>
  );
}
