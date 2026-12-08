import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { I18nProvider } from "@/shared/i18n/I18nContext";
import { LocaleToggleButton } from "@/shared/i18n/LocaleToggleButton";
import { LOCALE_STORAGE_KEY } from "@/shared/i18n/locales";
import { UiLocaleAccountSync } from "./UiLocaleAccountSync";

type MockPrefs = { outputLanguage?: string; uiLocale?: "en" | "zh-CN" } | null | undefined;

const mockAuthState = {
  isAuthenticated: false,
  user: null as { id: string } | null,
};
let mockPrefs: MockPrefs = undefined;
const mockSetUiLocale = vi.fn<(args: { uiLocale: "en" | "zh-CN" }) => Promise<null>>();

vi.mock("@/features/auth/useAuth", () => ({
  useAuth: () => mockAuthState,
}));

vi.mock("convex/react", () => ({
  useQuery: (_query: unknown, args: unknown) => (args === "skip" ? undefined : mockPrefs),
  useMutation: () => mockSetUiLocale,
}));

function Harness({ initialLocale }: { initialLocale?: "en" | "zh-CN" }) {
  return (
    <I18nProvider initialLocale={initialLocale}>
      <UiLocaleAccountSync />
      <LocaleToggleButton />
    </I18nProvider>
  );
}

describe("UiLocaleAccountSync", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.lang = "en";
    mockAuthState.isAuthenticated = false;
    mockAuthState.user = null;
    mockPrefs = undefined;
    mockSetUiLocale.mockReset();
    mockSetUiLocale.mockResolvedValue(null);
  });

  it("pulls the saved account locale when signing in on a fresh device", async () => {
    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: "user-1" };
    mockPrefs = { uiLocale: "zh-CN" };

    render(<Harness initialLocale="en" />);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("zh-CN");
    });
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("zh-CN");
    expect(mockSetUiLocale).not.toHaveBeenCalled();
  });

  it("persists explicit locale toggles to the account when signed in", async () => {
    const user = userEvent.setup();
    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: "user-1" };
    mockPrefs = { uiLocale: "en" };

    render(<Harness initialLocale="en" />);

    await user.click(screen.getByRole("button", { name: "Switch language to 简体中文" }));

    expect(mockSetUiLocale).toHaveBeenCalledWith({ uiLocale: "zh-CN" });
    expect(document.documentElement.lang).toBe("zh-CN");
  });

  it("does not call setUiLocale when unauthenticated", async () => {
    const user = userEvent.setup();
    render(<Harness initialLocale="en" />);

    await user.click(screen.getByRole("button", { name: "Switch language to 简体中文" }));

    expect(mockSetUiLocale).not.toHaveBeenCalled();
    expect(document.documentElement.lang).toBe("zh-CN");
  });

  it("applies live cross-device locale updates pushed from Convex", async () => {
    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: "user-1" };
    mockPrefs = { uiLocale: "en" };

    const { rerender } = render(<Harness initialLocale="en" />);
    expect(document.documentElement.lang).toBe("en");

    // Simulate another device updating uiLocale to zh-CN.
    mockPrefs = { uiLocale: "zh-CN" };
    rerender(<Harness initialLocale="en" />);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("zh-CN");
    });
    expect(window.localStorage.getItem(LOCALE_STORAGE_KEY)).toBe("zh-CN");
  });

  it("seeds the account from an explicit pre-login localStorage choice when server uiLocale is absent", async () => {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, "zh-CN");
    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: "user-2" };
    mockPrefs = null;

    render(<Harness initialLocale="zh-CN" />);

    await waitFor(() => {
      expect(mockSetUiLocale).toHaveBeenCalledWith({ uiLocale: "zh-CN" });
    });
  });

  it("seeds a detected zh-CN UI locale on first login even without localStorage so AI output defaults match", async () => {
    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: "user-zh-browser" };
    mockPrefs = null;

    render(<Harness initialLocale="zh-CN" />);

    await waitFor(() => {
      expect(mockSetUiLocale).toHaveBeenCalledWith({ uiLocale: "zh-CN" });
    });
  });

  it("does not write to Convex on first login when locale is default English and no explicit choice exists", async () => {
    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: "user-en-default" };
    mockPrefs = null;

    render(<Harness initialLocale="en" />);

    await waitFor(() => {
      expect(document.documentElement.lang).toBe("en");
    });
    expect(mockSetUiLocale).not.toHaveBeenCalled();
  });

  it("ignores stale server snapshots while a user-initiated mutation is in flight", async () => {
    const user = userEvent.setup();
    let resolveMutation!: (value: null) => void;
    mockSetUiLocale.mockImplementation(
      () =>
        new Promise<null>((resolve) => {
          resolveMutation = resolve;
        })
    );

    mockAuthState.isAuthenticated = true;
    mockAuthState.user = { id: "user-1" };
    mockPrefs = { uiLocale: "en" };

    const { rerender } = render(<Harness initialLocale="en" />);

    await user.click(screen.getByRole("button", { name: "Switch language to 简体中文" }));
    expect(document.documentElement.lang).toBe("zh-CN");

    // Stale snapshot still says "en" while mutation is pending: must NOT revert to "en".
    mockPrefs = { uiLocale: "en" };
    rerender(<Harness initialLocale="en" />);
    expect(document.documentElement.lang).toBe("zh-CN");

    // Mutation resolves and server echoes "zh-CN".
    await act(async () => {
      resolveMutation(null);
    });
    mockPrefs = { uiLocale: "zh-CN" };
    rerender(<Harness initialLocale="en" />);
    expect(document.documentElement.lang).toBe("zh-CN");
  });
});
