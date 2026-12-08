import { useCallback } from "react";
import { useToast } from "@/shared/contexts/useToast";
import { getUserFacingErrorMessage } from "@/shared/utils/errorParser";

/**
 * Maps Convex / structured app errors to in-app toasts (ToastProvider).
 */
export function useServiceErrorToast() {
  const { error: toastError } = useToast();

  const showError = useCallback(
    (err: unknown, fallback = "Something went wrong") => {
      toastError(getUserFacingErrorMessage(err, fallback));
    },
    [toastError]
  );

  return { showError };
}
