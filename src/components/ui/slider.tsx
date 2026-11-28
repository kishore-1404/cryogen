import { Slider as BaseSlider } from "@base-ui/react/slider";
import { useId } from "react";
import { cn } from "@/lib/utils";

export interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  disabled?: boolean;
  onChange: (value: number) => void;
  className?: string;
  formatValue?: (value: number) => string;
}

/** Accessible parameter slider built on Base UI Slider. */
export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  unit = "",
  disabled = false,
  onChange,
  className,
  formatValue,
}: SliderProps) {
  const labelId = useId();
  const display = formatValue ? formatValue(value) : `${value}${unit}`;
  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <div className="flex items-center justify-between gap-2 text-xs font-sans">
        <span id={labelId} className="font-medium text-fg">
          {label}
        </span>
        <span className="font-mono tabular-nums text-fg-muted">{display}</span>
      </div>
      <BaseSlider.Root
        value={value}
        min={min}
        max={max}
        step={step}
        disabled={disabled}
        onValueChange={(next) => {
          if (typeof next === "number") onChange(next);
        }}
        aria-labelledby={labelId}
        className="relative flex h-5 w-full touch-none select-none items-center data-[disabled]:opacity-45"
      >
        <BaseSlider.Control className="flex w-full items-center py-2">
          <BaseSlider.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-border">
            <BaseSlider.Indicator className="h-full bg-primary" />
            <BaseSlider.Thumb
              getAriaLabel={() => label}
              className="block h-4 w-4 rounded-full border-2 border-primary bg-surface shadow-sm transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            />
          </BaseSlider.Track>
        </BaseSlider.Control>
      </BaseSlider.Root>
    </div>
  );
}
