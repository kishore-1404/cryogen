import { ChevronLeft, ChevronRight, RotateCcw } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export interface StepItem {
  title: string;
  description: string;
}

/** Accessible progressive step-by-step explanation control. */
export function Stepper({
  steps,
  activeStep,
  onStepChange,
}: {
  steps: StepItem[];
  activeStep?: number;
  onStepChange?: (index: number) => void;
}) {
  const [internal, setInternal] = useState(0);
  const current = activeStep ?? internal;
  const setStep = (next: number) => {
    const clamped = Math.max(0, Math.min(steps.length - 1, next));
    if (onStepChange) onStepChange(clamped);
    else setInternal(clamped);
  };

  const active = steps[current];

  return (
    <div className="rounded-lg border border-border bg-bg/70 p-3.5 font-sans">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="font-mono text-xs text-fg-muted tabular-nums">
          Step {current + 1} / {steps.length}
        </div>
        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            disabled={current === 0}
            onClick={() => setStep(current - 1)}
            aria-label="Previous step"
          >
            <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Previous</span>
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            disabled={current >= steps.length - 1}
            onClick={() => setStep(current + 1)}
            aria-label="Next step"
          >
            <span>Next</span>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setStep(0)}
            aria-label="Reset steps"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {active && (
        <div className="mt-3">
          <div className="text-sm font-semibold text-fg">{active.title}</div>
          <p className="mt-1 text-xs leading-relaxed text-fg-muted">{active.description}</p>
        </div>
      )}
    </div>
  );
}
