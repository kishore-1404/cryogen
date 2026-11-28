import { cva, type VariantProps } from "class-variance-authority";
import type * as React from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight",
  {
    variants: {
      tone: {
        neutral: "border-border bg-bg text-fg-muted",
        active:
          "border-[var(--viz-active)]/40 bg-[var(--viz-active-soft)] text-[var(--viz-active)]",
        success:
          "border-[var(--viz-success)]/40 bg-[var(--viz-success-soft)] text-[var(--viz-success)]",
        waiting:
          "border-[var(--viz-waiting)]/40 bg-[var(--viz-waiting-soft)] text-[var(--viz-waiting)]",
        failure:
          "border-[var(--viz-failure)]/40 bg-[var(--viz-failure-soft)] text-[var(--viz-failure)]",
        alternate:
          "border-[var(--viz-alternate)]/40 bg-[var(--viz-alternate-soft)] text-[var(--viz-alternate)]",
      },
    },
    defaultVariants: {
      tone: "neutral",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, tone, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ tone, className }))} {...props} />;
}
