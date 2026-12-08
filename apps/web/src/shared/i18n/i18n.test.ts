import { describe, expect, it } from "vitest";
import {
  getLimitErrorMessage,
  getServiceErrorMessage,
  getUpgradeMessage,
} from "@/shared/utils/errorParser";
import {
  DEFAULT_LOCALE,
  detectBrowserLocale,
  LOCALE_STORAGE_KEY,
  parseLocale,
  readInitialLocale,
  SUPPORTED_UI_LOCALES,
  storeLocale,
} from "./locales";
import { enMessages, type TranslationKey } from "./messages/en";
import { zhCnMessages } from "./messages/zh-CN";
import { MESSAGE_CATALOGS, translate } from "./translate";

function extractPlaceholders(template: string): string[] {
  return [...template.matchAll(/\{\{(\w+)\}\}/g)].map((m) => m[1]!).sort();
}

describe("i18n message catalogs & invariants", () => {
  const enKeys = Object.keys(enMessages) as TranslationKey[];

  it("keeps 100% key parity across every supported UI locale", () => {
    for (const { code } of SUPPORTED_UI_LOCALES) {
      const keys = Object.keys(MESSAGE_CATALOGS[code]).sort();
      expect(keys).toEqual([...enKeys].sort());
    }
  });

  it("has no empty or whitespace-only translations", () => {
    for (const { code } of SUPPORTED_UI_LOCALES) {
      for (const key of enKeys) {
        expect(MESSAGE_CATALOGS[code][key].trim().length, `${code}:${key}`).toBeGreaterThan(0);
      }
    }
  });

  it("preserves identical interpolation placeholders across locales", () => {
    for (const key of enKeys) {
      const enVars = extractPlaceholders(enMessages[key]);
      const zhVars = extractPlaceholders(zhCnMessages[key]);
      expect(zhVars, `placeholder mismatch on key ${key}`).toEqual(enVars);
    }
  });

  it("interpolates named parameters cleanly", () => {
    expect(translate("en", "sources.selectedCount", { selected: 2, total: 5 })).toBe(
      "2 of 5 selected"
    );
    expect(translate("zh-CN", "sources.selectedCount", { selected: 2, total: 5 })).toBe(
      "已选 2 / 5 项"
    );
  });
});

describe("locale detection and persistence", () => {
  it("parses supported language tags and ignores unknown ones", () => {
    expect(parseLocale("en")).toBe("en");
    expect(parseLocale("en-US")).toBe("en");
    expect(parseLocale("zh")).toBe("zh-CN");
    expect(parseLocale("zh-CN")).toBe("zh-CN");
    expect(parseLocale("zh-Hans-SG")).toBe("zh-CN");
    expect(parseLocale("fr-FR")).toBeNull();
    expect(parseLocale(null)).toBeNull();
  });

  it("detects browser locale from navigator language preferences", () => {
    expect(detectBrowserLocale(["zh-CN", "en-US"])).toBe("zh-CN");
    expect(detectBrowserLocale(["fr-FR", "zh-Hans"])).toBe("zh-CN");
    expect(detectBrowserLocale(["en-GB", "zh-CN"])).toBe("en");
    expect(detectBrowserLocale(["ja-JP"])).toBe(DEFAULT_LOCALE);
  });

  it("prefers saved localStorage locale over browser preference", () => {
    const map = new Map<string, string>();
    const storage = {
      getItem: (k: string) => map.get(k) ?? null,
      setItem: (k: string, v: string) => {
        map.set(k, v);
      },
    };

    expect(readInitialLocale(storage, ["zh-CN"])).toBe("zh-CN");
    storeLocale("en", storage);
    expect(map.get(LOCALE_STORAGE_KEY)).toBe("en");
    expect(readInitialLocale(storage, ["zh-CN"])).toBe("en");
  });

  it("localizes limit, upgrade, and service error messages in zh-CN", () => {
    const notebookLimit = {
      isLimitError: true as const,
      code: "NOTEBOOK_LIMIT_REACHED" as const,
      limit: 5,
      current: 5,
      limitType: "notebook" as const,
      isPro: false,
    };
    expect(getLimitErrorMessage(notebookLimit, "zh-CN")).toContain("5/5");
    expect(getLimitErrorMessage(notebookLimit, "zh-CN")).toContain("笔记本");
    expect(getUpgradeMessage(notebookLimit, "zh-CN")).toContain("200");
    expect(
      getServiceErrorMessage(
        { kind: "endpoint", code: "UNAUTHENTICATED", message: "Auth required" },
        "zh-CN"
      )
    ).toBe("请先登录以继续。");
  });
});
