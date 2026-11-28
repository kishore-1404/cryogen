import { type ReactNode, useEffect, useRef, useState } from "react";
import { Stage } from "react-konva";

export interface CryogenCanvasPalette {
  isDark: boolean;
  bg: string;
  surface: string;
  surfaceElevated: string;
  fg: string;
  fgMuted: string;
  primary: string;
  border: string;
  active: string;
  activeSoft: string;
  success: string;
  successSoft: string;
  waiting: string;
  waitingSoft: string;
  failure: string;
  failureSoft: string;
  alternate: string;
  alternateSoft: string;
  inactive: string;
  fontSans: string;
  fontMono: string;
}

const LIGHT_PALETTE: CryogenCanvasPalette = {
  isDark: false,
  bg: "#f3f4f8",
  surface: "#ffffff",
  surfaceElevated: "#fafbfe",
  fg: "#202439",
  fgMuted: "#5a6174",
  primary: "#385ab6",
  border: "#d8deeb",
  active: "#2c4ba3",
  activeSoft: "rgba(100, 133, 219, 0.16)",
  success: "#1f6e58",
  successSoft: "rgba(57, 155, 128, 0.16)",
  waiting: "#8a5d0b",
  waitingSoft: "rgba(213, 163, 72, 0.18)",
  failure: "#b3323d",
  failureSoft: "rgba(214, 107, 115, 0.16)",
  alternate: "#634ca3",
  alternateSoft: "rgba(149, 128, 204, 0.16)",
  inactive: "#5a6174",
  fontSans: '"IBM Plex Sans Variable", "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
  fontMono: '"IBM Plex Mono", ui-monospace, monospace',
};

const DARK_PALETTE: CryogenCanvasPalette = {
  isDark: true,
  bg: "#171c2b",
  surface: "#242b3d",
  surfaceElevated: "#2b3348",
  fg: "#e3e9fa",
  fgMuted: "#a9b1c9",
  primary: "#a9bdf9",
  border: "#414d68",
  active: "#8aa6f2",
  activeSoft: "rgba(100, 133, 219, 0.24)",
  success: "#58c7a9",
  successSoft: "rgba(57, 155, 128, 0.24)",
  waiting: "#ecc06b",
  waitingSoft: "rgba(213, 163, 72, 0.24)",
  failure: "#f0959c",
  failureSoft: "rgba(214, 107, 115, 0.24)",
  alternate: "#bba9ec",
  alternateSoft: "rgba(149, 128, 204, 0.24)",
  inactive: "#a9b1c9",
  fontSans: '"IBM Plex Sans Variable", "IBM Plex Sans", ui-sans-serif, system-ui, sans-serif',
  fontMono: '"IBM Plex Mono", ui-monospace, monospace',
};

export function useCryogenCanvasPalette(): CryogenCanvasPalette {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const sync = () => setIsDark(document.documentElement.classList.contains("dark"));
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  return isDark ? DARK_PALETTE : LIGHT_PALETTE;
}

export interface CanvasSceneProps {
  logicalWidth: number;
  logicalHeight: number;
  ariaLabel: string;
  srSummary?: string;
  minHeight?: number;
  children: (ctx: {
    palette: CryogenCanvasPalette;
    scale: number;
    width: number;
    height: number;
  }) => ReactNode;
}

/**
 * Thin responsive Konva Stage wrapper with ResizeObserver scaling,
 * Cobalt & Paper theme synchronization, and SSR-safe hydration.
 */
export function CanvasScene({
  logicalWidth,
  logicalHeight,
  ariaLabel,
  srSummary,
  minHeight = 200,
  children,
}: CanvasSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [containerWidth, setContainerWidth] = useState(logicalWidth);
  const palette = useCryogenCanvasPalette();

  useEffect(() => {
    setMounted(true);
    const el = containerRef.current;
    if (!el) return;

    const update = () => {
      const next = el.clientWidth;
      if (next > 0) setContainerWidth(next);
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const scale = Math.min(1.25, Math.max(0.35, containerWidth / logicalWidth));
  const stageWidth = Math.max(240, Math.round(containerWidth));
  const stageHeight = Math.max(minHeight, Math.round(logicalHeight * (stageWidth / logicalWidth)));
  const effectiveScale = stageWidth / logicalWidth;

  return (
    <section
      ref={containerRef}
      aria-label={ariaLabel}
      className="relative w-full overflow-hidden rounded-lg border border-border bg-bg"
      style={{ minHeight: `${stageHeight}px` }}
    >
      {mounted ? (
        <Stage
          width={stageWidth}
          height={stageHeight}
          scaleX={effectiveScale}
          scaleY={effectiveScale}
        >
          {children({
            palette,
            scale,
            width: logicalWidth,
            height: logicalHeight,
          })}
        </Stage>
      ) : (
        <div
          className="flex items-center justify-center font-mono text-xs text-fg-muted"
          style={{ height: `${stageHeight}px` }}
        >
          Initializing interactive canvas…
        </div>
      )}
      {srSummary && <p className="sr-only">{srSummary}</p>}
    </section>
  );
}
