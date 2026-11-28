import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Demo } from "@/components/viz/Demo";
import { cn } from "@/lib/utils";

export interface CodeStep {
  title: string;
  explanation: string;
  highlightLines: number[];
}

/** Synchronized prose + line-highlighted code walkthrough. */
export function CodeWalkthrough({
  title,
  code,
  steps,
}: {
  title: string;
  code: string;
  steps: CodeStep[];
}) {
  const [stepIdx, setStepIdx] = useState(0);
  const lines = code.trimEnd().split("\n");
  const current = steps[stepIdx];
  const highlighted = new Set(current?.highlightLines ?? []);

  return (
    <Demo
      title={title}
      onReset={() => setStepIdx(0)}
      statusText={`Step ${stepIdx + 1} of ${steps.length}: ${current?.title ?? ""}`}
    >
      <div className="grid gap-4 lg:grid-cols-5">
        <div className="space-y-2 lg:col-span-2">
          {steps.map((s, idx) => (
            <button
              key={s.title}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={cn(
                "w-full rounded-lg border p-3 text-left transition-colors cursor-pointer",
                idx === stepIdx
                  ? "border-primary bg-[var(--viz-active-soft)]"
                  : "border-border bg-bg/50 hover:bg-surface-elevated",
              )}
            >
              <div className="font-mono text-[11px] font-semibold text-primary">Step {idx + 1}</div>
              <div className="mt-0.5 text-sm font-semibold text-fg">{s.title}</div>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted">{s.explanation}</p>
            </button>
          ))}
          <div className="flex gap-2 pt-1">
            <Button
              type="button"
              size="sm"
              variant="secondary"
              disabled={stepIdx === 0}
              onClick={() => setStepIdx((i) => Math.max(0, i - 1))}
            >
              Previous
            </Button>
            <Button
              type="button"
              size="sm"
              variant="primary"
              disabled={stepIdx >= steps.length - 1}
              onClick={() => setStepIdx((i) => Math.min(steps.length - 1, i + 1))}
            >
              Next
            </Button>
          </div>
        </div>

        <section
          // biome-ignore lint/a11y/noNoninteractiveTabindex: scrollable region must be keyboard focusable
          tabIndex={0}
          aria-label="Walkthrough source code"
          className="overflow-x-auto rounded-lg border border-border bg-bg p-3 font-mono text-xs leading-relaxed lg:col-span-3"
        >
          {lines.map((line, i) => {
            const lineNum = i + 1;
            const active = highlighted.has(lineNum);
            return (
              <div
                key={lineNum}
                className={cn(
                  "flex gap-3 rounded px-2 py-0.5",
                  active ? "bg-[var(--viz-active-soft)] text-fg" : "text-fg-muted",
                )}
              >
                <span className="w-5 shrink-0 select-none text-right text-fg-muted tabular-nums">
                  {lineNum}
                </span>
                <span className="whitespace-pre">{line || " "}</span>
              </div>
            );
          })}
        </section>
      </div>
    </Demo>
  );
}
