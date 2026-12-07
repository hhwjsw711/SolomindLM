import * as Sentry from "@sentry/react-native";

export const log = {
  info: (...args: unknown[]) => {
    if (__DEV__) console.log("[Better Memory]", ...args);
  },
  warn: (...args: unknown[]) => {
    console.warn("[Better Memory]", ...args);
    if (process.env.EXPO_PUBLIC_SENTRY_DSN) {
      Sentry.captureMessage(args.map(String).join(" "), "warning");
    }
  },
  error: (...args: unknown[]) => {
    console.error("[Better Memory]", ...args);
    if (!process.env.EXPO_PUBLIC_SENTRY_DSN) return;
    const err = args.find((arg): arg is Error => arg instanceof Error);
    if (err) {
      Sentry.captureException(err);
      return;
    }
    Sentry.captureMessage(args.map(String).join(" "), "error");
  },
};
