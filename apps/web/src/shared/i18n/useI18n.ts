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

export type LocaleChangeListener = (locale: UiLocale) => void;

export interface I18nSyncContextType {
  /** Apply a locale synced from the user's account without re-firing user-change listeners. */
  applyExternalLocale: (locale: UiLocale) => void;
  /** Subscribe to explicit user-initiated locale changes (for syncing to account settings). */
  subscribeLocaleChange: (listener: LocaleChangeListener) => () => void;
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

export const I18nSyncContext = createContext<I18nSyncContextType>({
  applyExternalLocale: () => undefined,
  subscribeLocaleChange: () => () => undefined,
});

export function useI18n(): I18nContextType {
  return useContext(I18nContext);
}

export function useI18nSync(): I18nSyncContextType {
  return useContext(I18nSyncContext);
}
