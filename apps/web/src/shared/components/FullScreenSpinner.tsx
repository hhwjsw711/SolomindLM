import { Spinner } from "@/shared/components/ui/spinner";
import { useI18n } from "@/shared/i18n/useI18n";

/** Full-screen spinner while the app shell or the AI consent check loads. */
export function FullScreenSpinner() {
  const { t } = useI18n();
  return (
    <div className="flex h-screen w-full items-center justify-center bg-background">
      <span className="text-primary">
        <Spinner className="size-8" aria-label={t("common.loadingAria")} />
      </span>
    </div>
  );
}
