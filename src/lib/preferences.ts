export type ThemePreference = "light" | "dark" | "system";
export type TextSizePreference = "sm" | "md" | "lg";

export interface CryogenPreferences {
  version: 1;
  theme: ThemePreference;
  textSize: TextSizePreference;
  focusMode: boolean;
}

export const PREFS_STORAGE_KEY = "cryogen-prefs-v1";

export const DEFAULT_PREFERENCES: CryogenPreferences = {
  version: 1,
  theme: "system",
  textSize: "md",
  focusMode: false,
};

/** Parse stored preferences safely, falling back to defaults on invalid/legacy data. */
export function loadPreferences(): CryogenPreferences {
  if (typeof window === "undefined") return DEFAULT_PREFERENCES;
  try {
    const raw = localStorage.getItem(PREFS_STORAGE_KEY);
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw) as Partial<CryogenPreferences>;
    if (parsed.version !== 1) return DEFAULT_PREFERENCES;
    return {
      version: 1,
      theme:
        parsed.theme === "light" || parsed.theme === "dark" || parsed.theme === "system"
          ? parsed.theme
          : "system",
      textSize:
        parsed.textSize === "sm" || parsed.textSize === "md" || parsed.textSize === "lg"
          ? parsed.textSize
          : "md",
      focusMode: Boolean(parsed.focusMode),
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

/** Apply theme, text-size scale, and focus-mode attributes to <html>. */
export function applyPreferences(prefs: CryogenPreferences): void {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const prefersDark =
    typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
  const isDark = prefs.theme === "dark" || (prefs.theme === "system" && prefersDark);
  root.classList.toggle("dark", isDark);
  root.dataset.textSize = prefs.textSize;
  root.dataset.focus = prefs.focusMode ? "true" : "false";
}

/** Save preferences and broadcast to other islands/tabs. */
export function savePreferences(prefs: CryogenPreferences): void {
  applyPreferences(prefs);
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(prefs));
    window.dispatchEvent(new CustomEvent("cryogen:prefs", { detail: prefs }));
  } catch {
    // Ignore storage errors in restricted contexts
  }
}
