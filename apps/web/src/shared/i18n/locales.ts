export const SUPPORTED_UI_LOCALES = [
  { code: "en", label: "English", shortLabel: "EN" },
  { code: "zh-CN", label: "简体中文", shortLabel: "中文" },
] as const;

export type UiLocale = (typeof SUPPORTED_UI_LOCALES)[number]["code"];

export const LOCALE_STORAGE_KEY = "solomind_locale";
export const DEFAULT_LOCALE: UiLocale = "en";

export function parseLocale(value: string | null | undefined): UiLocale | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === "en" || normalized.startsWith("en-")) return "en";
  if (normalized === "zh" || normalized.startsWith("zh-")) return "zh-CN";
  return null;
}

export function detectBrowserLocale(languages?: readonly string[]): UiLocale {
  const candidates =
    languages ??
    (typeof navigator !== "undefined"
      ? navigator.languages?.length
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : []);

  for (const candidate of candidates) {
    const parsed = parseLocale(candidate);
    if (parsed) return parsed;
  }
  return DEFAULT_LOCALE;
}

export function readStoredLocale(storage?: Pick<Storage, "getItem">): UiLocale | null {
  try {
    return parseLocale((storage ?? globalThis.localStorage).getItem(LOCALE_STORAGE_KEY));
  } catch (error) {
    console.warn(
      "[i18n] Could not read the saved locale; falling back to browser language.",
      error
    );
    return null;
  }
}

export function readInitialLocale(
  storage?: Pick<Storage, "getItem">,
  languages?: readonly string[]
): UiLocale {
  return readStoredLocale(storage) ?? detectBrowserLocale(languages);
}

export function storeLocale(locale: UiLocale, storage?: Pick<Storage, "setItem">): void {
  try {
    (storage ?? globalThis.localStorage).setItem(LOCALE_STORAGE_KEY, locale);
  } catch (error) {
    console.warn(`[i18n] Could not save the ${locale} locale; it lasts for this page only.`, error);
  }
}

export function applyLocale(locale: UiLocale, root: HTMLElement = document.documentElement): void {
  root.lang = locale;
}

export function getActiveLocale(): UiLocale {
  if (typeof document !== "undefined") {
    const htmlLang = parseLocale(document.documentElement.lang);
    if (htmlLang) return htmlLang;
  }
  return DEFAULT_LOCALE;
}
