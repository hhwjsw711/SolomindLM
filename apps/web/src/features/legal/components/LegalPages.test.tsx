import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/shared/i18n/I18nContext";
import { PrivacyPolicy } from "./PrivacyPolicy";
import { TermsOfService } from "./TermsOfService";

vi.mock("@/shared/seo/SEOMeta", () => ({ SEOMeta: () => null }));

describe("Legal pages localization", () => {
  it("renders PrivacyPolicy in English and switches to Chinese via header toggle", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/privacy"]}>
        <I18nProvider initialLocale="en">
          <PrivacyPolicy />
        </I18nProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { level: 1, name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByText(/Last updated: November 5, 2026/)).toBeInTheDocument();
    expect(
      within(screen.getByRole("banner")).getByRole("link", { name: "Terms of Service" })
    ).toHaveAttribute("href", "/terms");

    await user.click(screen.getByRole("button", { name: "Switch language to 简体中文" }));

    expect(screen.getByRole("heading", { level: 1, name: "隐私政策" })).toBeInTheDocument();
    expect(screen.getByText(/最后更新：2026年11月5日/)).toBeInTheDocument();
    expect(screen.getByText(/本中文版本仅供阅读参考/)).toBeInTheDocument();
    const supportLinks = screen.getAllByRole("link", { name: "support@better-memory.com" });
    expect(supportLinks.length).toBeGreaterThan(0);
    expect(supportLinks[0]).toHaveAttribute("href", "mailto:support@better-memory.com");
  });

  it("renders TermsOfService in English and switches to Chinese via header toggle", async () => {
    const user = userEvent.setup();
    render(
      <MemoryRouter initialEntries={["/terms"]}>
        <I18nProvider initialLocale="en">
          <TermsOfService />
        </I18nProvider>
      </MemoryRouter>
    );

    expect(screen.getByRole("heading", { level: 1, name: "Terms of Service" })).toBeInTheDocument();
    expect(screen.getByText(/Last updated: October 5, 2026/)).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Switch language to 简体中文" }));

    expect(screen.getByRole("heading", { level: 1, name: "服务条款" })).toBeInTheDocument();
    expect(screen.getByText(/最后更新：2026年10月5日/)).toBeInTheDocument();
    expect(screen.getByText(/本中文版本仅供阅读参考/)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /许可应用程序最终用户许可协议/ })).toHaveAttribute(
      "href",
      "https://www.apple.com/legal/internet-services/itunes/dev/stdeula/"
    );
  });
});
