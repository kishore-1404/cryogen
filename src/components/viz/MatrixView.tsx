import { cn } from "../../lib/utils";

export interface MatrixViewProps {
  title?: string;
  values: number[][];
  rowLabels?: string[];
  colLabels?: string[];
  precision?: number;
  maxAbs?: number;
  selectedCell?: { row: number; col: number } | null;
  onSelectCell?: (row: number, col: number) => void;
  maskUpperTriangle?: boolean;
}

/**
 * Reusable matrix & attention-heatmap primitive with numeric readouts
 * and keyboard-accessible cell selection.
 */
export function MatrixView({
  title,
  values,
  rowLabels,
  colLabels,
  precision = 2,
  maxAbs,
  selectedCell,
  onSelectCell,
  maskUpperTriangle = false,
}: MatrixViewProps) {
  const flatMax =
    maxAbs ?? Math.max(1e-6, ...values.flat().map((v) => (Number.isFinite(v) ? Math.abs(v) : 0)));

  return (
    <div className="space-y-2">
      {title && (
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
          {title}
        </div>
      )}
      <section aria-label={title ?? "Matrix view"} className="overflow-x-auto pb-1">
        <table className="border-separate border-spacing-1 font-mono text-xs tabular-nums">
          {colLabels && (
            <thead>
              <tr>
                {rowLabels && <th className="px-1.5 py-1 text-left text-fg-muted" />}
                {colLabels.map((label, c) => (
                  <th
                    // biome-ignore lint/suspicious/noArrayIndexKey: matrix column position is fixed
                    key={`col-${label}-${c}`}
                    scope="col"
                    className="min-w-[54px] px-1.5 py-1 text-center text-[11px] font-medium text-fg-muted"
                  >
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
          )}
          <tbody>
            {values.map((row, r) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: matrix row position is fixed
              <tr key={`row-${r}`}>
                {rowLabels && (
                  <th
                    scope="row"
                    className="pr-2 text-right text-[11px] font-medium text-fg-muted whitespace-nowrap"
                  >
                    {rowLabels[r]}
                  </th>
                )}
                {row.map((val, c) => {
                  const masked = maskUpperTriangle && c > r;
                  const norm = masked ? 0 : Math.min(1, Math.abs(val) / flatMax);
                  const isNegative = val < 0;
                  const isSelected = selectedCell?.row === r && selectedCell?.col === c;
                  const bg = masked
                    ? "transparent"
                    : isNegative
                      ? `rgba(179, 50, 61, ${0.1 + norm * 0.45})`
                      : `rgba(56, 90, 182, ${0.08 + norm * 0.48})`;

                  return (
                    // biome-ignore lint/suspicious/noArrayIndexKey: matrix cell position is fixed
                    <td key={`cell-${r}-${c}`} className="p-0">
                      <button
                        type="button"
                        disabled={masked}
                        onClick={() => onSelectCell?.(r, c)}
                        aria-pressed={onSelectCell ? isSelected : undefined}
                        className={cn(
                          "flex h-10 w-full min-w-[54px] items-center justify-center rounded border px-1.5 font-mono text-xs transition-colors",
                          masked
                            ? "border-dashed border-border text-fg-muted/60 cursor-not-allowed"
                            : "border-border text-fg hover:border-primary",
                          isSelected && "ring-2 ring-primary",
                        )}
                        style={{ backgroundColor: bg }}
                      >
                        {masked ? "−∞" : val.toFixed(precision)}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
