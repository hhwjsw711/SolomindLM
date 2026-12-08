import type { UiLocale } from "./locales";
import { enMessages, type TranslationKey } from "./messages/en";
import { zhCnMessages } from "./messages/zh-CN";

export type TranslationParams = Record<string, string | number>;

export const MESSAGE_CATALOGS: Record<UiLocale, Record<TranslationKey, string>> = {
  en: enMessages,
  "zh-CN": zhCnMessages,
};

export function translate(
  locale: UiLocale,
  key: TranslationKey,
  params?: TranslationParams
): string {
  const template = MESSAGE_CATALOGS[locale][key] ?? enMessages[key];
  if (!params) return template;
  return template.replace(/\{\{(\w+)\}\}/g, (_, token: string) =>
    token in params ? String(params[token]) : `{{${token}}}`
  );
}
