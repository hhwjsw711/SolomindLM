export type MobileLocale = "en" | "zh-CN";

export const DEFAULT_MOBILE_LOCALE: MobileLocale = "en";
export const MOBILE_LOCALE_STORAGE_KEY = "solomind_mobile_locale";

export function normalizeMobileLocale(value: string | null | undefined): MobileLocale | null {
  if (!value) return null;
  const trimmed = value.trim().toLowerCase();
  if (trimmed === "en" || trimmed.startsWith("en-")) return "en";
  if (trimmed === "zh" || trimmed.startsWith("zh-") || trimmed.startsWith("zh_")) return "zh-CN";
  return null;
}

export function detectDeviceLocale(): MobileLocale {
  try {
    const resolved = Intl.DateTimeFormat().resolvedOptions().locale;
    return normalizeMobileLocale(resolved) ?? DEFAULT_MOBILE_LOCALE;
  } catch {
    return DEFAULT_MOBILE_LOCALE;
  }
}
