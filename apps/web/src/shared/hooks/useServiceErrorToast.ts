import { useCallback } from "react";
import { useToast } from "@/shared/contexts/useToast";
import { useI18n } from "@/shared/i18n/useI18n";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";

/**
 * Maps Convex / structured app errors to in-app toasts (ToastProvider).
 */
export function useServiceErrorToast() {
  const { error: toastError } = useToast();
  const { locale, t } = useI18n();

  const showError = useCallback(
    (err: unknown, fallback?: string) => {
      toastError(getUserFacingErrorMessage(err, fallback ?? t("error.genericShort"), { locale }));
    },
    [toastError, locale, t]
  );

  return { showError };
}
