import { DEFAULT_MOBILE_LOCALE, type MobileLocale } from "@mobile/i18n/locales";
import { translateMobile } from "@mobile/i18n/messages";

export type WebViewLoadError = { kind: "network" } | { kind: "http"; status: number };

export type LoadErrorCopy = {
  title: string;
  message: string;
  /** URL and dev-server hint; null outside development so store builds never show it. */
  devDetails: string | null;
};

export function getLoadErrorCopy(
  error: WebViewLoadError,
  uri: string,
  isDev: boolean,
  locale: MobileLocale = DEFAULT_MOBILE_LOCALE
): LoadErrorCopy {
  const copy =
    error.kind === "network"
      ? {
          title: translateMobile(locale, "webview.error.networkTitle"),
          message: translateMobile(locale, "webview.error.networkMessage"),
        }
      : {
          title: translateMobile(locale, "webview.error.httpTitle"),
          message: translateMobile(locale, "webview.error.httpMessage", {
            status: error.status,
          }),
        };

  return {
    ...copy,
    devDetails: isDev
      ? `${uri}\n\nRun \`bun run dev:web\` on your PC. Emulator uses http://10.0.2.2:5173; physical devices need your LAN IP in EXPO_PUBLIC_WEB_URL.`
      : null,
  };
}
