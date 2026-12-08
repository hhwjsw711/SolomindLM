import type { UiLocale } from "@/shared/i18n/locales";

export const SUPPORTED_LANGUAGES = [
  { code: "en", label: "English", labelZh: "英语 (English)" },
  { code: "ar", label: "Arabic", labelZh: "阿拉伯语" },
  { code: "bn", label: "Bengali", labelZh: "孟加拉语" },
  { code: "zh-CN", label: "Chinese (Simplified)", labelZh: "简体中文" },
  { code: "fr", label: "French", labelZh: "法语" },
  { code: "de", label: "German", labelZh: "德语" },
  { code: "hi", label: "Hindi", labelZh: "印地语" },
  { code: "id", label: "Indonesian", labelZh: "印度尼西亚语" },
  { code: "ja", label: "Japanese", labelZh: "日语" },
  { code: "ko", label: "Korean", labelZh: "韩语" },
  { code: "pt", label: "Portuguese", labelZh: "葡萄牙语" },
  { code: "ru", label: "Russian", labelZh: "俄语" },
  { code: "es", label: "Spanish", labelZh: "西班牙语" },
  { code: "tr", label: "Turkish", labelZh: "土耳其语" },
  { code: "ur", label: "Urdu", labelZh: "乌尔都语" },
  { code: "vi", label: "Vietnamese", labelZh: "越南语" },
] as const;

export function getSupportedLanguageLabel(
  entry: (typeof SUPPORTED_LANGUAGES)[number],
  locale: UiLocale
): string {
  return locale === "zh-CN" ? entry.labelZh : entry.label;
}
