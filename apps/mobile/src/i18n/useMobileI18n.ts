import { createContext, useContext } from "react";
import { DEFAULT_MOBILE_LOCALE, type MobileLocale } from "./locales";
import { type MobileMessageKey, translateMobile } from "./messages";

export type MobileTranslateFn = (
  key: MobileMessageKey,
  params?: Record<string, string | number>
) => string;

export interface MobileI18nContextValue {
  locale: MobileLocale;
  setLocale: (next: MobileLocale) => void;
  toggleLocale: () => void;
  t: MobileTranslateFn;
}

const defaultT: MobileTranslateFn = (key, params) =>
  translateMobile(DEFAULT_MOBILE_LOCALE, key, params);

export const MobileI18nContext = createContext<MobileI18nContextValue>({
  locale: DEFAULT_MOBILE_LOCALE,
  setLocale: () => undefined,
  toggleLocale: () => undefined,
  t: defaultT,
});

export function useMobileI18n(): MobileI18nContextValue {
  return useContext(MobileI18nContext);
}
