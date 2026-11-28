import { BookOpen, ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  applyPreferences,
  DEFAULT_PREFERENCES,
  loadPreferences,
  savePreferences,
} from "@/lib/preferences";
import { cn } from "@/lib/utils";

export interface OutlineHeading {
  depth: number;
  slug: string;
  text: string;
}

/**
 * Sticky IntersectionObserver scroll-spy outline on desktop,
 * collapsing into an accessible disclosure on mobile/tablet.
 */
export function ArticleOutline({
  headings,
  variant = "desktop",
}: {
  headings: OutlineHeading[];
  variant?: "desktop" | "mobile";
}) {
  const filtered = useMemo(() => headings.filter((h) => h.depth >= 2 && h.depth <= 3), [headings]);
  const [activeSlug, setActiveSlug] = useState<string>(filtered[0]?.slug ?? "");
  const [focusMode, setFocusMode] = useState(false);

  useEffect(() => {
    setFocusMode(loadPreferences().focusMode);
    const onPrefs = () => setFocusMode(loadPreferences().focusMode);
    window.addEventListener("cryogen:prefs", onPrefs);
    return () => window.removeEventListener("cryogen:prefs", onPrefs);
  }, []);

  useEffect(() => {
    if (filtered.length === 0) return;
    const targets = filtered
      .map((h) => document.getElementById(h.slug))
      .filter((el): el is HTMLElement => el !== null);
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSlug(visible[0].target.id);
        }
      },
      { rootMargin: "-72px 0px -65% 0px", threshold: [0, 1] },
    );

    for (const t of targets) observer.observe(t);

    const onScroll = () => {
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        const last = filtered[filtered.length - 1];
        if (last) setActiveSlug(last.slug);
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [filtered]);

  const toggleFocus = () => {
    const current = loadPreferences();
    const next = { ...DEFAULT_PREFERENCES, ...current, focusMode: !current.focusMode };
    setFocusMode(next.focusMode);
    savePreferences(next);
    applyPreferences(next);
  };

  if (filtered.length === 0) return null;

  if (variant === "mobile") {
    return (
      <details className="mb-6 rounded-xl border border-border bg-surface px-4 py-3 font-sans lg:hidden">
        <summary className="flex cursor-pointer items-center justify-between font-mono text-xs font-semibold uppercase tracking-wider text-fg-muted">
          <span>In This Article ({filtered.length})</span>
          <ChevronDown className="h-4 w-4" aria-hidden="true" />
        </summary>
        <ul className="mt-3 space-y-1.5 border-t border-border pt-3 text-sm">
          {filtered.map((h) => (
            <li key={h.slug} className={h.depth === 3 ? "pl-3.5 text-xs" : ""}>
              <a
                href={`#${h.slug}`}
                className={cn(
                  "block rounded py-0.5 transition-colors",
                  activeSlug === h.slug
                    ? "font-medium text-primary"
                    : "text-fg-muted hover:text-fg",
                )}
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </details>
    );
  }

  return (
    <div className="sticky top-20 space-y-6 font-sans">
      <nav aria-label="Article outline">
        <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-fg-muted">
          Outline
        </div>
        <ul className="mt-3 space-y-1.5 border-l border-border pl-3 text-xs">
          {filtered.map((h) => {
            const active = activeSlug === h.slug;
            return (
              <li key={h.slug} className={h.depth === 3 ? "pl-3" : ""}>
                <a
                  href={`#${h.slug}`}
                  aria-current={active ? "location" : undefined}
                  className={cn(
                    "block py-0.5 leading-snug transition-colors",
                    active ? "font-semibold text-primary" : "text-fg-muted hover:text-fg",
                  )}
                >
                  {h.text}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="border-t border-border pt-4">
        <Button
          type="button"
          variant={focusMode ? "primary" : "secondary"}
          size="sm"
          onClick={toggleFocus}
          aria-pressed={focusMode}
          className="w-full justify-start text-xs"
        >
          <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{focusMode ? "Exit Focus Mode" : "Focus Mode"}</span>
        </Button>
      </div>
    </div>
  );
}
