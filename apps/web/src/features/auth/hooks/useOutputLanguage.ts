import { api } from "@convex/_generated/api";
import { useMutation, useQuery } from "convex/react";
import { useI18n } from "@/shared/i18n/useI18n";

export function useOutputLanguage(isAuthenticated: boolean) {
  const { locale } = useI18n();
  const prefs = useQuery(api.userPreferences.index.getMyPreferences, isAuthenticated ? {} : "skip");
  const setLanguageMutation = useMutation(api.userPreferences.index.setOutputLanguage);
  return {
    language: prefs?.outputLanguage ?? prefs?.uiLocale ?? locale,
    isLoading: prefs === undefined,
    setLanguage: (code: string) => {
      void setLanguageMutation({ outputLanguage: code }).catch((err) => {
        console.error("[language] setOutputLanguage failed", err);
      });
    },
  };
}
