import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { getNativeWebViewBridge } from "@/utils/platformDetection";
import { applyLocale, readInitialLocale, storeLocale, type UiLocale } from "./locales";
import { translate } from "./translate";
import { I18nContext, type TranslateFn } from "./useI18n";

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: UiLocale;
}) {
  const [locale, setLocaleState] = useState<UiLocale>(() => initialLocale ?? readInitialLocale());

  useEffect(() => {
    applyLocale(locale);

    // Let the mobile shell match native alerts and error screens to the active web locale.
    try {
      getNativeWebViewBridge()?.postMessage(JSON.stringify({ type: "shell-web:locale", locale }));
    } catch {
      /* ignore */
    }
  }, [locale]);

  const setLocale = useCallback((next: UiLocale) => {
    setLocaleState(next);
    storeLocale(next);
  }, []);

  const t = useCallback<TranslateFn>((key, params) => translate(locale, key, params), [locale]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
