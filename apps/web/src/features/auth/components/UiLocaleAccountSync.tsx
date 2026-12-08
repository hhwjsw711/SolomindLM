import { api } from "@convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useEffect, useRef } from "react";
import { useAuth } from "@/features/auth/useAuth";
import { parseLocale, readStoredLocale, type UiLocale } from "@/shared/i18n/locales";
import { useI18n, useI18nSync } from "@/shared/i18n/useI18n";

/**
 * Keeps the user's interface language preference in sync with Convex `userPreferences.uiLocale`.
 *
 * - On sign-in: pulls the saved account locale (if any) and applies it locally (which also mirrors
 *   to the mobile native shell via `shell-web:locale`).
 * - First sign-in with no saved account locale: seeds the account from an explicit local choice
 *   (e.g., if the user switched languages on the landing page before signing in).
 * - While signed in: persists explicit locale switches to Convex and reacts to live updates pushed
 *   from other devices.
 */
export function UiLocaleAccountSync() {
  const { isAuthenticated, user } = useAuth();
  const { locale } = useI18n();
  const { applyExternalLocale, subscribeLocaleChange } = useI18nSync();

  const prefs = useQuery(api.userPreferences.index.getMyPreferences, isAuthenticated ? {} : "skip");
  const setUiLocaleMutation = useMutation(api.userPreferences.index.setUiLocale);

  // Track the last synced server locale for the current signed-in user so we only apply genuine
  // remote updates (and avoid overwriting an in-flight user toggle with a stale snapshot).
  const activeUserKeyRef = useRef<string | null>(null);
  const lastServerLocaleRef = useRef<UiLocale | null | undefined>(undefined);
  const pendingMutationTargetRef = useRef<UiLocale | null>(null);

  const userKey = isAuthenticated ? (user?.id ?? "__authenticated__") : null;

  // Reset sync tracking whenever auth state or signed-in user changes.
  useEffect(() => {
    if (activeUserKeyRef.current !== userKey) {
      activeUserKeyRef.current = userKey;
      lastServerLocaleRef.current = undefined;
      pendingMutationTargetRef.current = null;
    }
  }, [userKey]);

  // Persist explicit user locale switches to Convex while signed in.
  useEffect(() => {
    if (!isAuthenticated) return;

    return subscribeLocaleChange((next) => {
      pendingMutationTargetRef.current = next;
      void setUiLocaleMutation({ uiLocale: next })
        .then(() => {
          if (pendingMutationTargetRef.current === next) {
            lastServerLocaleRef.current = next;
          }
        })
        .catch((err) => {
          if (pendingMutationTargetRef.current === next) {
            pendingMutationTargetRef.current = null;
          }
          console.error("[i18n] setUiLocale failed", err);
        });
    });
  }, [isAuthenticated, setUiLocaleMutation, subscribeLocaleChange]);

  // Reconcile incoming account preference snapshots from Convex.
  useEffect(() => {
    if (!isAuthenticated || prefs === undefined) return;

    const serverLocale = parseLocale(prefs?.uiLocale);

    // Wait for our own in-flight mutation to echo back before reacting to snapshots.
    if (pendingMutationTargetRef.current !== null) {
      if (serverLocale === pendingMutationTargetRef.current) {
        lastServerLocaleRef.current = serverLocale;
        pendingMutationTargetRef.current = null;
      }
      return;
    }

    // First snapshot for this signed-in session.
    if (lastServerLocaleRef.current === undefined) {
      if (serverLocale) {
        lastServerLocaleRef.current = serverLocale;
        applyExternalLocale(serverLocale);
        return;
      }

      // Account has never saved a UI locale yet: seed from an explicit local choice, or from a
      // non-English detected browser locale so backend AI output defaults match the active UI.
      const initialSeedLocale = readStoredLocale() ?? (locale !== "en" ? locale : null);
      if (initialSeedLocale) {
        lastServerLocaleRef.current = initialSeedLocale;
        pendingMutationTargetRef.current = initialSeedLocale;
        void setUiLocaleMutation({ uiLocale: initialSeedLocale }).catch((err) => {
          if (pendingMutationTargetRef.current === initialSeedLocale) {
            pendingMutationTargetRef.current = null;
          }
          console.error("[i18n] Initial setUiLocale seed failed", err);
        });
      } else {
        lastServerLocaleRef.current = null;
      }
      return;
    }

    // Live cross-device update from another session.
    if (serverLocale && serverLocale !== lastServerLocaleRef.current) {
      lastServerLocaleRef.current = serverLocale;
      applyExternalLocale(serverLocale);
    }
  }, [applyExternalLocale, isAuthenticated, locale, prefs, setUiLocaleMutation]);

  return null;
}
