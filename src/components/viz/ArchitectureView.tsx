import { LikeC4MantineProvider, LikeC4ModelProvider, LikeC4Styles, LikeC4View } from "likec4/react";
import { useEffect, useState } from "react";
import { likec4model as paymentSystemModel } from "../../generated/likec4/payment-system";

export interface ArchitectureViewOption {
  id: string;
  label: string;
}

export interface ArchitectureViewProps {
  model?: "payment-system";
  view?: string;
  views?: ArchitectureViewOption[];
  title?: string;
  caption?: string;
  height?: number;
}

const DEFAULT_VIEWS: ArchitectureViewOption[] = [
  { id: "index", label: "System Context" },
  { id: "containers", label: "Containers" },
  { id: "payment_components", label: "Components" },
  { id: "deployment", label: "Deployment" },
  { id: "processing_flow", label: "Dynamic Flow" },
];

export function ArchitectureView({
  model = "payment-system",
  view = "containers",
  views = DEFAULT_VIEWS,
  title = "Software Architecture Model",
  caption,
  height = 460,
}: ArchitectureViewProps) {
  const [activeView, setActiveView] = useState(view);
  const [mounted, setMounted] = useState(false);
  const [colorScheme, setColorScheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    setMounted(true);
    const syncTheme = () => {
      setColorScheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
    };
    syncTheme();
    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
    return () => observer.disconnect();
  }, []);

  const selectedModel = model === "payment-system" ? paymentSystemModel : paymentSystemModel;

  return (
    <figure className="wide my-8 rounded-xl border border-border bg-surface p-4 sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
        <div>
          <span className="font-mono text-[11px] uppercase tracking-wider text-fg-muted">
            LikeC4 Architecture
          </span>
          <h4 className="font-sans text-sm font-semibold text-fg">{title}</h4>
        </div>
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Architecture views">
          {views.map((v) => {
            const active = activeView === v.id;
            return (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveView(v.id)}
                className={`rounded-md px-2.5 py-1 font-sans text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-fg"
                    : "border border-border bg-bg text-fg-muted hover:text-fg"
                }`}
              >
                {v.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        className="relative w-full overflow-hidden rounded-lg border border-border bg-bg"
        style={{ height: `${height}px` }}
      >
        {mounted ? (
          <LikeC4MantineProvider forceColorScheme={colorScheme}>
            <LikeC4Styles rootSelector=":root" />
            <LikeC4ModelProvider likec4model={selectedModel as never}>
              <LikeC4View
                viewId={activeView as never}
                colorScheme={colorScheme}
                pannable
                zoomable
                controls
                showNavigationButtons
                enableFocusMode={false}
                style={{ width: "100%", height: "100%" }}
              />
            </LikeC4ModelProvider>
          </LikeC4MantineProvider>
        ) : (
          <div className="flex h-full items-center justify-center font-mono text-xs text-fg-muted">
            Loading interactive LikeC4 architecture view ({activeView})…
          </div>
        )}
      </div>

      {caption && (
        <figcaption className="mt-2.5 font-sans text-[13px] leading-relaxed text-fg-muted">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
