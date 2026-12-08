import * as SecureStore from "expo-secure-store";
import { type ReactNode, useCallback, useEffect, useMemo, useState } from "react";
import { Platform } from "react-native";
import {
  detectDeviceLocale,
  MOBILE_LOCALE_STORAGE_KEY,
  type MobileLocale,
  normalizeMobileLocale,
} from "./locales";
import { translateMobile } from "./messages";
import { MobileI18nContext, type MobileTranslateFn } from "./useMobileI18n";

async function readStoredMobileLocale(): Promise<MobileLocale | null> {
  try {
    if (Platform.OS === "web") {
      if (typeof globalThis.window === "undefined") return null;
      return normalizeMobileLocale(
        globalThis.window.localStorage.getItem(MOBILE_LOCALE_STORAGE_KEY)
      );
    }
    return normalizeMobileLocale(await SecureStore.getItemAsync(MOBILE_LOCALE_STORAGE_KEY));
  } catch {
    return null;
  }
}

async function persistMobileLocale(locale: MobileLocale): Promise<void> {
  try {
    if (Platform.OS === "web") {
      if (typeof globalThis.window === "undefined") return;
      globalThis.window.localStorage.setItem(MOBILE_LOCALE_STORAGE_KEY, locale);
      return;
    }
    await SecureStore.setItemAsync(MOBILE_LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore storage failures */
  }
}

export function MobileI18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<MobileLocale>(() => detectDeviceLocale());

  useEffect(() => {
    let active = true;
    void readStoredMobileLocale().then((stored) => {
      if (active && stored) {
        setLocaleState(stored);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const setLocale = useCallback((next: MobileLocale) => {
    setLocaleState(next);
    void persistMobileLocale(next);
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: MobileLocale = prev === "zh-CN" ? "en" : "zh-CN";
      void persistMobileLocale(next);
      return next;
    });
  }, []);

  const t = useCallback<MobileTranslateFn>(
    (key, params) => translateMobile(locale, key, params),
    [locale]
  );

  const value = useMemo(
    () => ({ locale, setLocale, toggleLocale, t }),
    [locale, setLocale, toggleLocale, t]
  );

  return <MobileI18nContext.Provider value={value}>{children}</MobileI18nContext.Provider>;
}
