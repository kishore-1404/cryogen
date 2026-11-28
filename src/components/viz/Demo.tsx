import { RotateCcw } from "lucide-react";
import { MotionConfig } from "motion/react";
import type * as React from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface LegendItem {
  label: string;
  tone: "active" | "success" | "waiting" | "failure" | "alternate" | "inactive";
}

export interface DemoProps {
  title: string;
  caption?: string;
  legend?: LegendItem[];
  controls?: React.ReactNode;
  statusText?: string;
  onReset?: () => void;
  breakout?: boolean;
  className?: string;
  children: React.ReactNode;
}

const TONE_DOT: Record<LegendItem["tone"], string> = {
  active: "bg-[var(--viz-active)]",
  success: "bg-[var(--viz-success)]",
  waiting: "bg-[var(--viz-waiting)]",
  failure: "bg-[var(--viz-failure)]",
  alternate: "bg-[var(--viz-alternate)]",
  inactive: "bg-[var(--viz-inactive)]",
};

/**
 * Composable Cryogen interactive figure shell.
 * Provides consistent framing, legend, controls bar, reset action, and reduced-motion context.
 */
export function Demo({
  title,
  caption,
  legend,
  controls,
  statusText,
  onReset,
  breakout = false,
  className,
  children,
}: DemoProps) {
  return (
    <MotionConfig reducedMotion="user">
      <figure
        className={cn("my-8 font-sans", breakout && "breakout", className)}
        aria-label={title}
      >
        <div className="overflow-hidden rounded-xl border border-border bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-surface-elevated px-4 py-2.5">
            <span className="font-mono text-xs font-semibold tracking-tight text-fg">{title}</span>
            <div className="flex flex-wrap items-center gap-3">
              {legend && legend.length > 0 && (
                <ul className="flex flex-wrap items-center gap-3" aria-label="Legend">
                  {legend.map((item) => (
                    <li
                      key={item.label}
                      className="inline-flex items-center gap-1.5 text-[11px] text-fg-muted"
                    >
                      <span
                        className={cn("inline-block h-2.5 w-2.5 rounded-full", TONE_DOT[item.tone])}
                        aria-hidden="true"
                      />
                      {item.label}
                    </li>
                  ))}
                </ul>
              )}
              {onReset && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={onReset}
                  className="h-7 px-2 text-xs"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </Button>
              )}
            </div>
          </div>

          <div className="p-4 sm:p-5">{children}</div>

          {controls && (
            <div className="border-t border-border bg-bg/60 px-4 py-3 sm:px-5">{controls}</div>
          )}

          {statusText && (
            <div
              aria-live="polite"
              className="border-t border-border/70 bg-surface-elevated px-4 py-2 font-mono text-xs text-fg-muted sm:px-5"
            >
              {statusText}
            </div>
          )}
        </div>
        {caption && (
          <figcaption className="mt-2.5 text-xs leading-relaxed text-fg-muted">
            {caption}
          </figcaption>
        )}
      </figure>
    </MotionConfig>
  );
}
