import { createContext, useContext } from "react";
import { DEFAULT_LOCALE, type UiLocale } from "./locales";
import type { TranslationKey } from "./messages/en";
import { type TranslationParams, translate } from "./translate";

export type TranslateFn = (key: TranslationKey, params?: TranslationParams) => string;

export interface I18nContextType {
  locale: UiLocale;
  setLocale: (locale: UiLocale) => void;
  t: TranslateFn;
}

const defaultTranslate: TranslateFn = (key, params) => translate(DEFAULT_LOCALE, key, params);

/**
 * Default context falls back to English so isolated unit tests rendering components
 * without an I18nProvider keep working without extra boilerplate.
 */
export const I18nContext = createContext<I18nContextType>({
  locale: DEFAULT_LOCALE,
  setLocale: () => undefined,
  t: defaultTranslate,
});

export function useI18n(): I18nContextType {
  return useContext(I18nContext);
}
