import { type ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { getNativeWebViewBridge } from "@/utils/platformDetection";
import { applyLocale, readInitialLocale, storeLocale, type UiLocale } from "./locales";
import { translate } from "./translate";
import {
  I18nContext,
  I18nSyncContext,
  type LocaleChangeListener,
  type TranslateFn,
} from "./useI18n";

export function I18nProvider({
  children,
  initialLocale,
}: {
  children: ReactNode;
  initialLocale?: UiLocale;
}) {
  const [locale, setLocaleState] = useState<UiLocale>(() => initialLocale ?? readInitialLocale());
  const listenersRef = useRef<Set<LocaleChangeListener>>(new Set());

  useEffect(() => {
    applyLocale(locale);

    // Let the mobile shell match native alerts and error screens to the active web locale.
    try {
      getNativeWebViewBridge()?.postMessage(JSON.stringify({ type: "shell-web:locale", locale }));
    } catch {
      /* ignore */
    }
  }, [locale]);

  const applyExternalLocale = useCallback((next: UiLocale) => {
    setLocaleState(next);
    storeLocale(next);
  }, []);

  const setLocale = useCallback((next: UiLocale) => {
    setLocaleState(next);
    storeLocale(next);
    for (const listener of listenersRef.current) {
      listener(next);
    }
  }, []);

  const subscribeLocaleChange = useCallback((listener: LocaleChangeListener) => {
    listenersRef.current.add(listener);
    return () => {
      listenersRef.current.delete(listener);
    };
  }, []);

  const t = useCallback<TranslateFn>((key, params) => translate(locale, key, params), [locale]);

  const value = useMemo(() => ({ locale, setLocale, t }), [locale, setLocale, t]);
  const syncValue = useMemo(
    () => ({ applyExternalLocale, subscribeLocaleChange }),
    [applyExternalLocale, subscribeLocaleChange]
  );

  return (
    <I18nSyncContext.Provider value={syncValue}>
      <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
    </I18nSyncContext.Provider>
  );
}
