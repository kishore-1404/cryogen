import { BookOpen, Menu, Monitor, Moon, Search, SlidersHorizontal, Sun, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import {
  applyPreferences,
  type CryogenPreferences,
  DEFAULT_PREFERENCES,
  loadPreferences,
  PREFS_STORAGE_KEY,
  savePreferences,
  type TextSizePreference,
  type ThemePreference,
} from "@/lib/preferences";
import { cn } from "@/lib/utils";

interface SearchResultItem {
  id: string;
  url: string;
  title: string;
  excerpt: string;
}

interface NavLinkItem {
  href: string;
  label: string;
}

type PagefindModule = {
  search: (q: string) => Promise<{
    results: Array<{
      id: string;
      data: () => Promise<{ url: string; meta?: { title?: string }; excerpt?: string }>;
    }>;
  }>;
};

/**
 * Global header controls: Cmd+K Pagefind search, Reader Preferences (theme, text size, focus mode),
 * and accessible mobile navigation drawer.
 */
export function HeaderControls({
  navLinks,
  currentPath,
}: {
  navLinks: NavLinkItem[];
  currentPath: string;
}) {
  const [prefs, setPrefs] = useState<CryogenPreferences>(DEFAULT_PREFERENCES);
  const [resolvedDark, setResolvedDark] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [searching, setSearching] = useState(false);

  const pagefindRef = useRef<PagefindModule | null>(null);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMounted(true);
    const loaded = loadPreferences();
    setPrefs(loaded);
    applyPreferences(loaded);
    setResolvedDark(document.documentElement.classList.contains("dark"));

    const onCustom = (e: Event) => {
      const detail = (e as CustomEvent<CryogenPreferences>).detail;
      if (detail) {
        setPrefs(detail);
        setResolvedDark(document.documentElement.classList.contains("dark"));
      }
    };
    const onStorage = (e: StorageEvent) => {
      if (e.key === PREFS_STORAGE_KEY) {
        const next = loadPreferences();
        setPrefs(next);
        applyPreferences(next);
        setResolvedDark(document.documentElement.classList.contains("dark"));
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setMobileMenuOpen((open) => {
          if (open) menuBtnRef.current?.focus();
          return false;
        });
      }
    };

    window.addEventListener("cryogen:prefs", onCustom);
    window.addEventListener("storage", onStorage);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("cryogen:prefs", onCustom);
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults([]);
      return;
    }

    let cancelled = false;
    setSearching(true);

    (async () => {
      try {
        if (!pagefindRef.current) {
          const pfPath = "/pagefind/pagefind.js";
          pagefindRef.current = (await import(/* @vite-ignore */ pfPath)) as PagefindModule;
        }
        const res = await pagefindRef.current.search(trimmed);
        const top = await Promise.all(
          res.results.slice(0, 6).map(async (r) => {
            const d = await r.data();
            return {
              id: r.id,
              url: d.url,
              title: d.meta?.title ?? d.url,
              excerpt: d.excerpt ?? "",
            };
          }),
        );
        if (!cancelled) setResults(top);
      } catch {
        if (!cancelled) setResults([]);
      } finally {
        if (!cancelled) setSearching(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [query, searchOpen]);

  const updatePref = (patch: Partial<CryogenPreferences>) => {
    const next = { ...prefs, ...patch };
    setPrefs(next);
    savePreferences(next);
    setResolvedDark(document.documentElement.classList.contains("dark"));
  };

  const quickToggleTheme = () => {
    const currentlyDark = document.documentElement.classList.contains("dark");
    const next: ThemePreference = currentlyDark ? "light" : "dark";
    updatePref({ theme: next });
  };

  return (
    <>
      <div className="flex items-center gap-1.5">
        {/* Global Search (Cmd+K) */}
        <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
          <DialogTrigger
            render={
              <Button
                type="button"
                variant="secondary"
                size="sm"
                className="h-8 gap-2 px-2.5 text-xs text-fg-muted hover:text-fg"
              >
                <Search className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Search</span>
                <kbd className="hidden rounded border border-border bg-bg px-1.5 py-0.5 font-mono text-[10px] text-fg-muted md:inline">
                  ⌘K
                </kbd>
              </Button>
            }
          />
          <DialogContent
            title="Search Cryogen"
            description="Search published articles, concepts, and interactive laboratories."
            className="w-[min(94vw,36rem)]"
          >
            <div className="space-y-3">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-muted"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search distributed locks, fencing tokens, B-trees..."
                  aria-label="Search query"
                  className="h-10 w-full rounded-lg border border-border bg-bg pl-9 pr-3 font-sans text-sm text-fg placeholder:text-fg-muted focus-visible:outline-2 focus-visible:outline-primary"
                />
              </div>

              {searching && (
                <div className="py-4 text-center font-mono text-xs text-fg-muted">Searching...</div>
              )}

              {!searching && query.trim() && results.length === 0 && (
                <div className="rounded-lg border border-border bg-bg/60 p-4 text-center font-sans text-xs text-fg-muted">
                  No matching articles found for "{query}".
                </div>
              )}

              {results.length > 0 && (
                <ul className="max-h-72 space-y-2 overflow-y-auto">
                  {results.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.url}
                        onClick={() => setSearchOpen(false)}
                        className="block rounded-lg border border-border bg-bg p-3 transition-colors hover:border-primary/50 hover:bg-surface-elevated"
                      >
                        <div className="font-sans text-sm font-semibold text-fg">{item.title}</div>
                        {item.excerpt && (
                          <p
                            className="mt-1 line-clamp-2 font-sans text-xs text-fg-muted [&>mark]:bg-[var(--viz-active-soft)] [&>mark]:text-primary"
                            // biome-ignore lint/security/noDangerouslySetInnerHtml: Pagefind sanitized excerpt markup
                            dangerouslySetInnerHTML={{ __html: item.excerpt }}
                          />
                        )}
                      </a>
                    </li>
                  ))}
                </ul>
              )}

              {!query.trim() && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-[11px] text-fg-muted">
                  <span>Type to search full article text</span>
                  <a
                    href="/articles"
                    onClick={() => setSearchOpen(false)}
                    className="text-primary hover:underline"
                  >
                    Browse all articles →
                  </a>
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>

        {/* Reader Preferences */}
        <Dialog open={prefsOpen} onOpenChange={setPrefsOpen}>
          <DialogTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon"
                aria-label="Reader preferences"
                title="Reader preferences"
                className="h-8 w-8 text-fg-muted hover:text-fg"
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              </Button>
            }
          />
          <DialogContent
            title="Reader Preferences"
            description="Customize theme, reading scale, and focus mode. Saved locally across sessions."
          >
            <div className="space-y-4 font-sans">
              <div>
                <div className="mb-2 text-xs font-semibold text-fg">Theme</div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "light", label: "Paper", Icon: Sun },
                      { id: "dark", label: "Cobalt", Icon: Moon },
                      { id: "system", label: "System", Icon: Monitor },
                    ] as const
                  ).map(({ id, label, Icon }) => (
                    <Button
                      key={id}
                      type="button"
                      size="sm"
                      variant={prefs.theme === id ? "primary" : "secondary"}
                      onClick={() => updatePref({ theme: id })}
                      aria-pressed={prefs.theme === id}
                    >
                      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{label}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div>
                <div className="mb-2 text-xs font-semibold text-fg">Reading Text Size</div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "sm", label: "Compact" },
                      { id: "md", label: "Standard" },
                      { id: "lg", label: "Large" },
                    ] as { id: TextSizePreference; label: string }[]
                  ).map(({ id, label }) => (
                    <Button
                      key={id}
                      type="button"
                      size="sm"
                      variant={prefs.textSize === id ? "primary" : "secondary"}
                      onClick={() => updatePref({ textSize: id })}
                      aria-pressed={prefs.textSize === id}
                    >
                      {label}
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between rounded-lg border border-border bg-bg p-3">
                <div>
                  <div className="text-xs font-semibold text-fg">Focus Mode</div>
                  <div className="text-[11px] text-fg-muted">
                    Dim peripheral navigation while reading
                  </div>
                </div>
                <Button
                  type="button"
                  size="sm"
                  variant={prefs.focusMode ? "primary" : "secondary"}
                  onClick={() => updatePref({ focusMode: !prefs.focusMode })}
                  aria-pressed={prefs.focusMode}
                >
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{prefs.focusMode ? "On" : "Off"}</span>
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Quick Theme Toggle */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={quickToggleTheme}
          aria-label={
            mounted ? `Switch to ${resolvedDark ? "light" : "dark"} theme` : "Toggle theme"
          }
          className="h-8 w-8 text-fg-muted hover:text-fg"
        >
          {mounted && resolvedDark ? (
            <Sun className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Moon className="h-4 w-4" aria-hidden="true" />
          )}
        </Button>

        {/* Mobile Navigation Drawer */}
        <div className="sm:hidden">
          <Button
            ref={menuBtnRef}
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
            className="h-8 w-8 text-fg-muted hover:text-fg"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </Button>

          {mobileMenuOpen && (
            <>
              <div
                aria-hidden="true"
                onClick={() => setMobileMenuOpen(false)}
                className="fixed inset-0 top-14 z-40 bg-black/25"
              />
              <div className="fixed inset-x-0 top-14 z-50 border-b border-border bg-surface px-4 py-3 shadow-lg">
                <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
                  {navLinks.map((link) => {
                    const active =
                      currentPath === link.href ||
                      (link.href !== "/" && currentPath.startsWith(link.href));
                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "rounded-md px-3 py-2 font-sans text-sm font-medium transition-colors",
                          active
                            ? "border border-border bg-bg text-primary"
                            : "text-fg-muted hover:bg-bg hover:text-fg",
                        )}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </nav>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Persistent Exit Focus Mode pill visible on all viewports when Focus Mode is active */}
      {mounted && prefs.focusMode && (
        <div className="cryogen-focus-keep fixed bottom-4 right-4 z-50">
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => updatePref({ focusMode: false })}
            className="shadow-lg"
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exit Focus Mode</span>
          </Button>
        </div>
      )}
    </>
  );
}
