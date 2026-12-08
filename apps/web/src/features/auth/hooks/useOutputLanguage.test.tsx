import { renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/shared/i18n/I18nContext";
import { useOutputLanguage } from "./useOutputLanguage";

let mockPrefs: { outputLanguage?: string; uiLocale?: "en" | "zh-CN" } | null | undefined = null;

vi.mock("convex/react", () => ({
  useQuery: () => mockPrefs,
  useMutation: () => vi.fn().mockResolvedValue(null),
}));

function makeWrapper(initialLocale: "en" | "zh-CN") {
  return ({ children }: { children: ReactNode }) => (
    <I18nProvider initialLocale={initialLocale}>{children}</I18nProvider>
  );
}

describe("useOutputLanguage", () => {
  beforeEach(() => {
    mockPrefs = null;
  });

  it("defaults to zh-CN when UI locale is zh-CN and outputLanguage is unset", () => {
    const { result } = renderHook(() => useOutputLanguage(true), {
      wrapper: makeWrapper("zh-CN"),
    });
    expect(result.current.language).toBe("zh-CN");
  });

  it("falls back to prefs.uiLocale when outputLanguage is unset", () => {
    mockPrefs = { uiLocale: "zh-CN" };
    const { result } = renderHook(() => useOutputLanguage(true), {
      wrapper: makeWrapper("en"),
    });
    expect(result.current.language).toBe("zh-CN");
  });

  it("respects explicit outputLanguage even when UI locale differs", () => {
    mockPrefs = { outputLanguage: "en", uiLocale: "zh-CN" };
    const { result } = renderHook(() => useOutputLanguage(true), {
      wrapper: makeWrapper("zh-CN"),
    });
    expect(result.current.language).toBe("en");
  });
});
