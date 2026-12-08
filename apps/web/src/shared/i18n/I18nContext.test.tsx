import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { LandingNav } from "@/features/landing/components/home/LandingNav";
import { HomeHeader } from "@/features/notebooks/components/home/HomeHeader";
import { ToolGrid } from "@/features/studio/components/ToolGrid";
import { Tabs } from "@/shared/components/ui/tabs";
import { STUDIO_TOOLS } from "@/shared/constants";
import { I18nProvider } from "./I18nContext";
import { LocaleToggleButton } from "./LocaleToggleButton";
import { LOCALE_STORAGE_KEY } from "./locales";

vi.mock("@/features/billing/hooks/useShowProBadges", () => ({
  useShowProBadges: () => false,
}));

describe("I18nProvider live language switching", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
  });

  it("switches LandingNav, HomeHeader, and ToolGrid between English and 简体中文 and persists choice", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <I18nProvider initialLocale="en">
          <LandingNav onGetStarted={vi.fn()} onLogin={vi.fn()} />
          <Tabs value="all">
            <HomeHeader
              viewMode="grid"
              onViewModeChange={vi.fn()}
              sortOption="date"
              onSortChange={vi.fn()}
              onCreateNotebook={vi.fn()}
              onCreateFolder={vi.fn()}
            />
          </Tabs>
          <ToolGrid tools={STUDIO_TOOLS} onToolClick={vi.fn()} />
        </I18nProvider>
      </MemoryRouter>
    );

    expect(document.documentElement.lang).toBe("en");
    expect(screen.getByRole("heading", { name: "Notebooks" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Flashcards" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Get started" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Switch language to 简体中文" }));

    expect(document.documentElement.lang).toBe("zh-CN");
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("zh-CN");
    expect(screen.getByRole("heading", { name: "笔记本" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "闪卡" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "免费开始" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Switch interface language to English" }));

    expect(document.documentElement.lang).toBe("en");
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("en");
    expect(screen.getByRole("heading", { name: "Notebooks" })).toBeInTheDocument();
  });

  it("toggles cleanly via LocaleToggleButton", async () => {
    const user = userEvent.setup();
    render(
      <I18nProvider initialLocale="zh-CN">
        <LocaleToggleButton />
      </I18nProvider>
    );

    const btn = screen.getByRole("button", { name: "Switch interface language to English" });
    expect(btn).toHaveTextContent("EN");
    await user.click(btn);
    expect(screen.getByRole("button", { name: "Switch language to 简体中文" })).toHaveTextContent(
      "中文"
    );
  });

  it("mirrors active locale to the native mobile WebView bridge", async () => {
    const postMessage = vi.fn();
    (
      window as unknown as { ReactNativeWebView?: { postMessage: (msg: string) => void } }
    ).ReactNativeWebView = { postMessage };
    const user = userEvent.setup();

    try {
      render(
        <I18nProvider initialLocale="en">
          <LocaleToggleButton />
        </I18nProvider>
      );

      expect(postMessage).toHaveBeenCalledWith(
        JSON.stringify({ type: "shell-web:locale", locale: "en" })
      );

      await user.click(screen.getByRole("button", { name: "Switch language to 简体中文" }));

      expect(postMessage).toHaveBeenCalledWith(
        JSON.stringify({ type: "shell-web:locale", locale: "zh-CN" })
      );
    } finally {
      delete (window as unknown as { ReactNativeWebView?: unknown }).ReactNativeWebView;
    }
  });
});
